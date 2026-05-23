import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Logo } from "@/components/Logo";
import { BottomNav } from "@/components/BottomNav";
import { UploadZone } from "@/components/UploadZone";
import { loadUser } from "@/lib/storage";

export const Route = createFileRoute("/upload")({
  component: UploadPage,
  head: () => ({ meta: [{ title: "Upload statement — Money Compass" }] }),
});

function UploadPage() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!loadUser()) navigate({ to: "/login" });
  }, [navigate]);

  return (
    <main className="min-h-screen bg-gradient-hero pb-28 md:pb-10">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
        </div>
      </header>
      <div className="mx-auto max-w-md px-4 pt-8 sm:px-6">
        <h1 className="text-center text-2xl font-bold">Upload your bank statement</h1>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm text-muted-foreground">
          We'll instantly turn it into a clean, AI-powered report.
        </p>
        <div className="mt-6">
          <UploadZone />
        </div>
        <div className="mt-6 rounded-2xl bg-card p-4 text-xs text-muted-foreground shadow-soft">
          <p className="font-semibold text-foreground">Tips for best results</p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Include columns like Date, Description, Amount (or Debit / Credit).</li>
            <li>Export 30–90 days for meaningful trends.</li>
            <li>CSV files only — your data never leaves your device.</li>
          </ul>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}
