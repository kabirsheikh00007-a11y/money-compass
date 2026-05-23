import Papa from "papaparse";

export type Txn = {
  date: Date;
  description: string;
  amount: number; // negative = spend, positive = income
  category: string;
};

export type Subscription = {
  merchant: string;
  amount: number;
  occurrences: number;
};

export type Analysis = {
  totalIncome: number;
  totalSpend: number;
  net: number;
  txCount: number;
  byCategory: { name: string; value: number }[];
  byMonth: { month: string; spend: number; income: number }[];
  subscriptions: Subscription[];
  score: number;
  insights: string[];
  topMerchants: { name: string; value: number }[];
};

const CATEGORY_RULES: { name: string; words: string[] }[] = [
  { name: "Food & Dining", words: ["uber eats", "doordash", "grubhub", "starbucks", "mcdonald", "chipotle", "restaurant", "cafe", "coffee", "pizza", "kfc", "subway", "dominos", "swiggy", "zomato"] },
  { name: "Groceries", words: ["walmart", "whole foods", "trader joe", "kroger", "safeway", "aldi", "costco", "grocery", "supermarket"] },
  { name: "Transport", words: ["uber", "lyft", "shell", "exxon", "chevron", "bp ", "gas", "parking", "transit", "metro", "ola"] },
  { name: "Shopping", words: ["amazon", "ebay", "target", "best buy", "ikea", "nike", "adidas", "zara", "h&m"] },
  { name: "Entertainment", words: ["netflix", "spotify", "hulu", "disney", "youtube", "apple music", "hbo", "cinema", "amc", "steam", "playstation", "xbox"] },
  { name: "Bills & Utilities", words: ["electric", "water", "internet", "comcast", "at&t", "verizon", "t-mobile", "utility", "gas bill"] },
  { name: "Health", words: ["pharmacy", "cvs", "walgreens", "doctor", "hospital", "clinic", "gym", "fitness", "peloton"] },
  { name: "Travel", words: ["airbnb", "booking.com", "hotel", "airlines", "delta", "united", "expedia"] },
  { name: "Software & SaaS", words: ["adobe", "notion", "figma", "github", "openai", "chatgpt", "google workspace", "dropbox", "icloud", "1password"] },
  { name: "Income", words: ["payroll", "salary", "deposit", "stripe", "paypal in", "interest"] },
];

function categorize(desc: string, amount: number): string {
  const d = desc.toLowerCase();
  if (amount > 0) return "Income";
  for (const rule of CATEGORY_RULES) {
    if (rule.words.some((w) => d.includes(w))) return rule.name;
  }
  return "Other";
}

function parseAmount(row: Record<string, string>): number {
  const keys = Object.keys(row);
  const amtKey = keys.find((k) => /amount|amt|value/i.test(k));
  const debitKey = keys.find((k) => /debit|withdraw|spent/i.test(k));
  const creditKey = keys.find((k) => /credit|deposit|received/i.test(k));
  if (amtKey) {
    const n = parseFloat(String(row[amtKey]).replace(/[^0-9.\-]/g, ""));
    return isNaN(n) ? 0 : n;
  }
  const debit = debitKey ? parseFloat(String(row[debitKey]).replace(/[^0-9.\-]/g, "")) || 0 : 0;
  const credit = creditKey ? parseFloat(String(row[creditKey]).replace(/[^0-9.\-]/g, "")) || 0 : 0;
  return credit - debit;
}

function parseDate(row: Record<string, string>): Date {
  const keys = Object.keys(row);
  const dateKey = keys.find((k) => /date|posted|time/i.test(k));
  if (!dateKey) return new Date();
  const v = String(row[dateKey]);
  const d = new Date(v);
  return isNaN(d.getTime()) ? new Date() : d;
}

function parseDesc(row: Record<string, string>): string {
  const keys = Object.keys(row);
  const dKey = keys.find((k) => /desc|narration|details|merchant|payee|memo/i.test(k));
  return dKey ? String(row[dKey]) : Object.values(row).join(" ");
}

export async function analyzeCsv(file: File): Promise<Analysis> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const txns: Txn[] = results.data
            .map((row) => {
              const amount = parseAmount(row);
              const description = parseDesc(row);
              return {
                date: parseDate(row),
                description,
                amount,
                category: categorize(description, amount),
              };
            })
            .filter((t) => t.amount !== 0 && t.description);
          resolve(buildAnalysis(txns));
        } catch (e) {
          reject(e);
        }
      },
      error: reject,
    });
  });
}

function buildAnalysis(txns: Txn[]): Analysis {
  const totalIncome = txns.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalSpend = txns.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const net = totalIncome - totalSpend;

  const catMap = new Map<string, number>();
  for (const t of txns) {
    if (t.amount < 0) {
      catMap.set(t.category, (catMap.get(t.category) || 0) + Math.abs(t.amount));
    }
  }
  const byCategory = Array.from(catMap.entries())
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);

  const monthMap = new Map<string, { spend: number; income: number }>();
  for (const t of txns) {
    const key = `${t.date.getFullYear()}-${String(t.date.getMonth() + 1).padStart(2, "0")}`;
    const cur = monthMap.get(key) || { spend: 0, income: 0 };
    if (t.amount < 0) cur.spend += Math.abs(t.amount);
    else cur.income += t.amount;
    monthMap.set(key, cur);
  }
  const byMonth = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, v]) => ({
      month: new Date(month + "-01").toLocaleString("en", { month: "short" }),
      spend: Math.round(v.spend),
      income: Math.round(v.income),
    }));

  // Subscriptions: same merchant key appearing 2+ times w/ similar amount
  const merchMap = new Map<string, { amounts: number[]; key: string }>();
  for (const t of txns) {
    if (t.amount >= 0) continue;
    const key = t.description.toLowerCase().replace(/[^a-z]/g, "").slice(0, 16);
    if (!key) continue;
    const cur = merchMap.get(key) || { amounts: [], key: t.description };
    cur.amounts.push(Math.abs(t.amount));
    merchMap.set(key, cur);
  }
  const subscriptions: Subscription[] = [];
  for (const [, v] of merchMap) {
    if (v.amounts.length >= 2) {
      const avg = v.amounts.reduce((a, b) => a + b, 0) / v.amounts.length;
      const variance = v.amounts.every((a) => Math.abs(a - avg) / avg < 0.15);
      if (variance && avg < 200) {
        subscriptions.push({
          merchant: v.key.trim().slice(0, 32),
          amount: Math.round(avg * 100) / 100,
          occurrences: v.amounts.length,
        });
      }
    }
  }
  subscriptions.sort((a, b) => b.amount * b.occurrences - a.amount * a.occurrences);

  // Top merchants
  const topMap = new Map<string, number>();
  for (const t of txns) {
    if (t.amount >= 0) continue;
    const key = t.description.split(/\s{2,}|\*/)[0].trim().slice(0, 24) || t.description.slice(0, 24);
    topMap.set(key, (topMap.get(key) || 0) + Math.abs(t.amount));
  }
  const topMerchants = Array.from(topMap.entries())
    .map(([name, value]) => ({ name, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Financial health score 0–100
  const savingsRate = totalIncome > 0 ? Math.max(0, net) / totalIncome : 0;
  const subBurden = totalSpend > 0 ? subscriptions.reduce((s, x) => s + x.amount, 0) / totalSpend : 0;
  const diversity = Math.min(byCategory.length / 8, 1);
  let score = Math.round(
    40 * savingsRate * 2.5 + // up to 40
      30 * (1 - Math.min(subBurden * 3, 1)) + // up to 30
      20 * diversity + // up to 20
      (net >= 0 ? 10 : 0)
  );
  score = Math.max(0, Math.min(100, score));

  const insights: string[] = [];
  if (byCategory[0]) insights.push(`Your biggest spending category is ${byCategory[0].name} at $${byCategory[0].value.toFixed(0)}.`);
  if (subscriptions.length) insights.push(`We detected ${subscriptions.length} recurring subscriptions costing ~$${subscriptions.reduce((s, x) => s + x.amount, 0).toFixed(0)}/cycle.`);
  if (savingsRate < 0.1) insights.push("Your savings rate is below 10% — try a 50/30/20 budget to free up cash.");
  else insights.push(`Nice — you're saving about ${(savingsRate * 100).toFixed(0)}% of income.`);
  if (net < 0) insights.push("You spent more than you earned this period. Review the top merchants below.");

  return {
    totalIncome: Math.round(totalIncome * 100) / 100,
    totalSpend: Math.round(totalSpend * 100) / 100,
    net: Math.round(net * 100) / 100,
    txCount: txns.length,
    byCategory,
    byMonth,
    subscriptions: subscriptions.slice(0, 6),
    score,
    insights,
    topMerchants,
  };
}

export function demoAnalysis(): Analysis {
  return {
    totalIncome: 5400,
    totalSpend: 4180,
    net: 1220,
    txCount: 87,
    byCategory: [
      { name: "Food & Dining", value: 720 },
      { name: "Groceries", value: 612 },
      { name: "Bills & Utilities", value: 540 },
      { name: "Shopping", value: 488 },
      { name: "Transport", value: 305 },
      { name: "Entertainment", value: 215 },
      { name: "Software & SaaS", value: 140 },
      { name: "Other", value: 1160 },
    ],
    byMonth: [
      { month: "Jul", spend: 3900, income: 5200 },
      { month: "Aug", spend: 4250, income: 5400 },
      { month: "Sep", spend: 4180, income: 5400 },
    ],
    subscriptions: [
      { merchant: "Netflix", amount: 15.99, occurrences: 3 },
      { merchant: "Spotify", amount: 9.99, occurrences: 3 },
      { merchant: "Adobe CC", amount: 54.99, occurrences: 2 },
      { merchant: "iCloud+", amount: 2.99, occurrences: 3 },
    ],
    score: 72,
    insights: [
      "Your biggest spending category is Food & Dining at $720.",
      "We detected 4 recurring subscriptions costing ~$84/cycle.",
      "Nice — you're saving about 23% of income.",
    ],
    topMerchants: [
      { name: "Amazon", value: 412 },
      { name: "Whole Foods", value: 388 },
      { name: "Uber Eats", value: 245 },
      { name: "Shell", value: 180 },
      { name: "Target", value: 162 },
    ],
  };
}
