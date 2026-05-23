import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { BottomNav } from "@/components/BottomNav";
import { loadUser, logout, type User } from "@/lib/storage";
import { Mail, Phone, LogOut, BellRing, Shield } from "lucide-react";

export const Route = createFileRoute("/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "Account — Money Compass" }] }),
});

function AccountPage() {
  const navigate = useNavigate();
  const [u, setU] = useState<User | null>(null);
  useEffect(() => {
    const usr = loadUser();
    if (!usr) {
      navigate({ to: "/login" });
      return;
    }
    setU(usr);
  }, [navigate]);

  if (!u) return null;

  return (
    <main className="min-h-screen bg-background pb-28 md:pb-10">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
        </div>
      </header>
      <div className="mx-auto max-w-md space-y-4 px-4 pt-6 sm:px-6">
        <div className="rounded-3xl bg-gradient-brand p-6 text-primary-foreground shadow-glow">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-xl font-bold">
              {u.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{u.name}</p>
              <p className="truncate text-sm opacity-85">{u.email}</p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border rounded-3xl bg-card shadow-soft">
          <Row icon={<Mail className="h-4 w-4" />} label="Email" value={u.email} />
          {u.phone && <Row icon={<Phone className="h-4 w-4" />} label="Phone" value={u.phone} />}
          <Row icon={<BellRing className="h-4 w-4" />} label="Monthly email report" value="Enabled" />
          <Row icon={<Shield className="h-4 w-4" />} label="Data" value="Stored on device" />
        </div>

        <button
          onClick={() => {
            logout();
            navigate({ to: "/" });
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-semibold text-destructive transition hover:bg-destructive/10"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
      <BottomNav />
    </main>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">{icon} {label}</span>
      <span className="ml-3 truncate font-medium">{value}</span>
    </div>
  );
}
