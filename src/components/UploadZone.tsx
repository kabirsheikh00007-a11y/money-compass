import { useRef, useState } from "react";
import { Upload, FileText, Loader2 } from "lucide-react";
import { analyzeCsv, demoAnalysis } from "@/lib/analyzeCsv";
import { saveAnalysis } from "@/lib/storage";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

export function UploadZone() {
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  async function handleFile(file: File) {
    if (!file.name.toLowerCase().endsWith(".csv")) {
      toast.error("Please upload a CSV file");
      return;
    }
    setBusy(true);
    try {
      const a = await analyzeCsv(file);
      saveAnalysis(a);
      toast.success("Analysis ready");
      navigate({ to: "/dashboard" });
    } catch (e) {
      toast.error("Could not parse that CSV");
      console.error(e);
    } finally {
      setBusy(false);
    }
  }

  function useDemo() {
    saveAnalysis(demoAnalysis());
    toast.success("Loaded demo data");
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
        className={`relative rounded-3xl border-2 border-dashed p-8 text-center transition ${
          drag ? "border-primary bg-primary/5" : "border-border bg-card"
        }`}
      >
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-brand shadow-glow">
          {busy ? (
            <Loader2 className="h-6 w-6 animate-spin text-primary-foreground" />
          ) : (
            <Upload className="h-6 w-6 text-primary-foreground" />
          )}
        </div>
        <h3 className="text-lg font-semibold">
          {busy ? "Analyzing your statement…" : "Drop your bank statement CSV"}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload your bank statement to generate insights
        </p>
        <input
          ref={input}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
          <button
            onClick={() => input.current?.click()}
            disabled={busy}
            className="w-full rounded-2xl bg-gradient-brand px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition active:scale-[0.98] disabled:opacity-60 sm:w-auto"
          >
            Browse file
          </button>
          <button
            onClick={useDemo}
            disabled={busy}
            className="w-full rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-accent active:scale-[0.98] sm:w-auto"
          >
            Try demo data
          </button>
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <FileText className="h-3.5 w-3.5" />
          Works with most bank CSV exports
        </div>
      </div>
    </div>
  );
}
