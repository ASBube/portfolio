import { useState } from "react";
import { Sparkles, Send, Info } from "lucide-react";
import { askSuggestions } from "@/content/portfolio";

// The site is built as static files, so there is no server function to call.
// Point VITE_ASK_ENDPOINT at an endpoint that accepts { question } and replies
// with { answer } or { error } to switch this section back on; while it is
// unset, the form reports that AI is not configured.
const ASK_ENDPOINT = import.meta.env["VITE_ASK_ENDPOINT"] as string | undefined;

export function AskMe() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // No endpoint configured: hide the section instead of showing visitors an error.
  if (!ASK_ENDPOINT) return null;

  async function ask(question: string) {
    if (!question.trim() || loading) return;
    if (!ASK_ENDPOINT) {
      setError("AI is not configured.");
      return;
    }
    setLoading(true);
    setAnswer(null);
    setError(null);
    try {
      const res = await fetch(ASK_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question: question.trim().slice(0, 500) }),
      });
      const r = (await res.json()) as { answer?: string; error?: string };
      if (r.error) setError(r.error);
      else if (r.answer) setAnswer(r.answer);
      else setError("Something went wrong. Please try again.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ask" aria-labelledby="ask-title" className="mx-auto max-w-3xl px-6 py-24">
      <p className="label-mono">07 / Ask</p>
      <h2 id="ask-title" className="mt-3 text-3xl font-medium tracking-tight sm:text-5xl">
        Ask about my <em className="serif-italic">work</em>
      </h2>
      <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
        <Info className="h-4 w-4" aria-hidden /> AI answers are based only on my portfolio.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
        className="mt-6 flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="ask-input" className="sr-only">Your question</label>
        <input
          id="ask-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. What did you build at Yooltech?"
          maxLength={500}
          className="flex-1 rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden /> Ask
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {askSuggestions.map((s) => (
          <button
            key={s}
            type="button"
            disabled={loading}
            onClick={() => {
              setQ(s);
              ask(s);
            }}
            className="rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground transition hover:border-primary hover:text-foreground disabled:opacity-60"
          >
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {(loading || answer || error) && (
          <div className="soft-card mt-6 p-5 text-sm leading-relaxed">
            {loading && (
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <Sparkles className="h-4 w-4 animate-pulse text-primary" aria-hidden /> Thinking…
              </span>
            )}
            {error && <span role="alert" className="text-destructive">{error}</span>}
            {answer && <p className="whitespace-pre-wrap">{answer}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
