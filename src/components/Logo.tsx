import { Compass } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand shadow-glow">
        <Compass className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-lg font-bold tracking-tight">
        Money <span className="text-gradient-brand">Compass</span>
      </span>
    </div>
  );
}
