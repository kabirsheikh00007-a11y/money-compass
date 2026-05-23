import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, Upload, Sparkles, User } from "lucide-react";

const items = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/insights", label: "Insights", icon: Sparkles },
  { to: "/account", label: "Account", icon: User },
];

export function BottomNav() {
  const loc = useLocation();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 safe-bottom md:hidden">
      <div className="mx-auto max-w-md px-4 pb-2">
        <div className="glass flex items-center justify-around rounded-2xl px-2 py-2 shadow-soft">
          {items.map(({ to, label, icon: Icon }) => {
            const active = loc.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[11px] transition ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "stroke-[2.5]" : ""}`} />
                <span className="font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
