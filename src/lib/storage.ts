import type { Analysis } from "./analyzeCsv";

const ANALYSIS_KEY = "mc.analysis";
const USER_KEY = "mc.user";

export type User = { name: string; email: string; phone?: string };

export const saveAnalysis = (a: Analysis) =>
  typeof window !== "undefined" && localStorage.setItem(ANALYSIS_KEY, JSON.stringify(a));
export const loadAnalysis = (): Analysis | null => {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(ANALYSIS_KEY);
  return v ? (JSON.parse(v) as Analysis) : null;
};
export const clearAnalysis = () => typeof window !== "undefined" && localStorage.removeItem(ANALYSIS_KEY);

export const saveUser = (u: User) =>
  typeof window !== "undefined" && localStorage.setItem(USER_KEY, JSON.stringify(u));
export const loadUser = (): User | null => {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(USER_KEY);
  return v ? (JSON.parse(v) as User) : null;
};
export const logout = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ANALYSIS_KEY);
};
