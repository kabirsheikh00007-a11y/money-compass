import { motion } from "motion/react";

export function Logo({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const isLarge = size === "lg";
  const iconSizeClass = isLarge ? "h-20 w-20" : size === "sm" ? "h-12 w-12" : "h-16 w-16";
  
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="flex items-center gap-4">
        <div className={`relative flex items-center justify-center ${iconSizeClass}`}>
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="compassGradient" x1="10%" y1="10%" x2="90%" y2="90%">
                <stop offset="0%" stopColor="oklch(0.52 0.22 277)" />
                <stop offset="100%" stopColor="oklch(0.7 0.15 215)" />
              </linearGradient>
              <linearGradient id="needleGradient" x1="25%" y1="25%" x2="75%" y2="75%">
                <stop offset="0%" stopColor="oklch(0.7 0.15 215)" />
                <stop offset="100%" stopColor="oklch(0.52 0.22 277)" />
              </linearGradient>
            </defs>

            <circle cx="50" cy="50" r="38" fill="white" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="url(#compassGradient)" strokeWidth="5" />
            <circle cx="50" cy="50" r="29" fill="none" stroke="oklch(0.52 0.22 277 / 0.14)" strokeWidth="1.75" />

            <path d="M50 6 L54 18 L50 16 L46 18 Z" fill="url(#compassGradient)" />
            <path d="M94 50 L82 54 L84 50 L82 46 Z" fill="url(#compassGradient)" />
            <path d="M50 94 L54 82 L50 84 L46 82 Z" fill="url(#compassGradient)" />
            <path d="M6 50 L18 54 L16 50 L18 46 Z" fill="url(#compassGradient)" />

            <path d="M50 18 V23" stroke="oklch(0.52 0.22 277)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M82 50 H77" stroke="oklch(0.52 0.22 277)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M50 82 V77" stroke="oklch(0.52 0.22 277)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M18 50 H23" stroke="oklch(0.52 0.22 277)" strokeWidth="2.2" strokeLinecap="round" />

            <path d="M31 31 L34 34" stroke="oklch(0.52 0.22 277 / 0.6)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M69 31 L66 34" stroke="oklch(0.52 0.22 277 / 0.6)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M31 69 L34 66" stroke="oklch(0.52 0.22 277 / 0.6)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M69 69 L66 66" stroke="oklch(0.52 0.22 277 / 0.6)" strokeWidth="1.8" strokeLinecap="round" />

            <motion.g
              initial={{ rotate: -12, opacity: 0 }}
              animate={{ rotate: [0, 5, 0], opacity: 1 }}
              transition={{
                opacity: { duration: 0.4 },
                rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ transformOrigin: "50px 50px" }}
            >
              <path d="M50 50 L73 27 L59 44 Z" fill="url(#compassGradient)" />
              <path d="M50 50 L27 73 L41 56 Z" fill="url(#needleGradient)" opacity="0.88" />
            </motion.g>

            <circle cx="50" cy="50" r="9" fill="white" stroke="url(#compassGradient)" strokeWidth="2.5" />
            <text
              x="50"
              y="54.5"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="oklch(0.52 0.22 277)"
              style={{ fontFamily: "system-ui, sans-serif" }}
            >
              ₹
            </text>
          </svg>
        </div>
        <div className="flex flex-col leading-tight">
          <div className={`${isLarge ? 'text-4xl' : 'text-2xl'} font-normal tracking-tight flex items-baseline gap-1`}>
            <span className="font-serif italic text-slate-900">Money</span>
            <span className="font-bold text-primary">Compass</span>
          </div>
          <span className={`${isLarge ? 'text-[11px]' : 'text-[9px]'} font-bold uppercase tracking-[0.3em] text-primary/60 mt-1`}>
            Financial Intelligence
          </span>
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-end gap-0.5 h-5">
          <div className="w-1.5 h-2 bg-primary/20 rounded-t-sm" />
          <div className="w-1.5 h-4 bg-primary/40 rounded-t-sm" />
          <div className="w-1.5 h-3 bg-primary/60 rounded-t-sm" />
          <div className="w-1.5 h-5 bg-primary rounded-t-sm" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-medium text-slate-400 leading-none">Transactions</span>
          <span className="text-[11px] font-medium text-primary leading-none mt-0.5">to Intelligence</span>
        </div>
      </div>
    </div>
  );
}
