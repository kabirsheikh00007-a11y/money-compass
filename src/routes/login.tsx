import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mail, Lock, User as UserIcon, Phone, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { saveUser, loadUser } from "@/lib/storage";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Sign in — Money Compass" }] }),
});

const COUNTRIES = [
  { code: "+1", flag: "🇺🇸" },
  { code: "+44", flag: "🇬🇧" },
  { code: "+91", flag: "🇮🇳" },
  { code: "+61", flag: "🇦🇺" },
  { code: "+49", flag: "🇩🇪" },
  { code: "+33", flag: "🇫🇷" },
  { code: "+81", flag: "🇯🇵" },
  { code: "+55", flag: "🇧🇷" },
];

function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cc, setCc] = useState("+1");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstRef.current?.focus();
  }, [mode]);

  useEffect(() => {
    if (loadUser()) navigate({ to: "/dashboard" });
  }, [navigate]);

  function validate() {
    const e: Record<string, string> = {};
    if (mode === "signup" && name.trim().length < 2) e.name = "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
    if (mode === "signup" && !/^\d{7,15}$/.test(phone)) e.phone = "Enter a valid phone";
    if (password.length < 6) e.password = "At least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    saveUser({ name: name || email.split("@")[0], email, phone: phone ? `${cc} ${phone}` : undefined });
    setBusy(false);
    setDone(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 900);
  }

  function google() {
    setBusy(true);
    setTimeout(() => {
      saveUser({ name: "Demo User", email: "demo@moneycompass.app" });
      toast.success("Signed in with Google");
      navigate({ to: "/dashboard" });
    }, 700);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-hero px-4 py-8">
      <div className="absolute inset-0 -z-10 bg-gradient-soft" />
      <div className="mx-auto flex max-w-md flex-col items-center">
        <Link to="/" className="mb-6">
          <Logo />
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass w-full rounded-3xl p-6 shadow-glow sm:p-8"
        >
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success text-success-foreground">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 text-xl font-semibold">You're in!</h2>
                <p className="mt-1 text-sm text-muted-foreground">Loading your dashboard…</p>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="text-2xl font-bold tracking-tight">
                  {mode === "signup" ? "Create your account" : "Welcome back"}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {mode === "signup"
                    ? "Start your 30-second money mind report."
                    : "Sign in to view your insights."}
                </p>

                <button
                  type="button"
                  onClick={google}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold transition hover:bg-accent active:scale-[0.99]"
                >
                  <GoogleIcon /> Continue with Google
                </button>

                <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-px flex-1 bg-border" />
                  or
                  <span className="h-px flex-1 bg-border" />
                </div>

                <form onSubmit={submit} className="space-y-3">
                  {mode === "signup" && (
                    <Field
                      icon={<UserIcon className="h-4 w-4" />}
                      label="Full name"
                      error={errors.name}
                    >
                      <input
                        ref={firstRef}
                        autoFocus
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Johnson"
                        className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
                      />
                    </Field>
                  )}
                  <Field
                    icon={<Mail className="h-4 w-4" />}
                    label="Email"
                    error={errors.email}
                  >
                    <input
                      ref={mode === "signin" ? firstRef : undefined}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
                    />
                  </Field>
                  {mode === "signup" && (
                    <Field
                      icon={<Phone className="h-4 w-4" />}
                      label="Phone"
                      error={errors.phone}
                    >
                      <select
                        value={cc}
                        onChange={(e) => setCc(e.target.value)}
                        className="mr-2 bg-transparent text-sm outline-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        placeholder="5551234567"
                        className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
                      />
                    </Field>
                  )}
                  <Field
                    icon={<Lock className="h-4 w-4" />}
                    label="Password"
                    error={errors.password}
                  >
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={busy}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-brand px-4 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition active:scale-[0.99] disabled:opacity-70"
                  >
                    {busy ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Please wait…
                      </>
                    ) : (
                      <>
                        {mode === "signup" ? "Create account" : "Sign in"}{" "}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-5 text-center text-sm text-muted-foreground">
                  {mode === "signup" ? "Already have an account? " : "New to Money Compass? "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode(mode === "signup" ? "signin" : "signup");
                      setErrors({});
                    }}
                    className="font-semibold text-primary hover:underline"
                  >
                    {mode === "signup" ? "Sign in" : "Create an account"}
                  </button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          By continuing you agree to our Terms & Privacy.
        </p>
      </div>
    </main>
  );
}

function Field({
  icon,
  label,
  error,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <div
        className={`flex items-center gap-2 rounded-2xl border bg-white/80 px-3.5 py-3 text-sm transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 ${
          error ? "border-destructive" : "border-border"
        }`}
      >
        <span className="text-muted-foreground">{icon}</span>
        {children}
      </div>
      {error && <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>}
    </label>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.8 0 19.5-8.7 19.5-19.5 0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 16.3 4.5 9.7 8.8 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 43.5c5 0 9.6-1.7 13.1-4.6l-6-5c-2 1.4-4.4 2.1-7.1 2.1-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.7 39.2 16.3 43.5 24 43.5z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4-4 5.3l6 5c-.4.4 6.7-4.9 6.7-14.3 0-1.2-.1-2.3-.4-3.5z"/>
    </svg>
  );
}
