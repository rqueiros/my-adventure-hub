import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Copy, Download, FileCode2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createEditorItem, generateMarkdown, nextId, parseDocument, type EditorConfig, type EditorFacet } from "@/lib/markdown-editor";

export const Route = createFileRoute("/admin")({ component: AdminPage });

async function readContent(key: string) {
  const response = await fetch(`/content/${key}.md?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("document");
  return response.text();
}

function AdminPage() {
  const [config, setConfig] = useState<EditorConfig | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    readContent("admin").then((raw) => {
      const { data } = parseDocument(raw);
      if (!Array.isArray(data.facets) || !data.labels) throw new Error("config");
      setConfig(data as unknown as EditorConfig);
    }).catch(() => setFailed(true));
  }, []);
  // Even the loading/error copy is read from runtime content; no bundled UI text.
  if (!config) return <main className="min-h-screen bg-background flex items-center justify-center" aria-busy={!failed}><Button variant="ghost" onClick={() => window.location.reload()} aria-label="↻"><RotateCcw className={failed ? "" : "animate-spin"} /></Button></main>;
  return <Editor config={config} />;
}

function Editor({ config }: { config: EditorConfig }) {
  const labels = config.labels;
  const [key, setKey] = useState(config.facets[0]?.key ?? "");
  const [drafts, setDrafts] = useState<Record<string, Record<string, string>>>({});
  const [result, setResult] = useState<{ snippet: string; complete: string; key: string } | null>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const facet = config.facets.find((entry) => entry.key === key);
  const values = drafts[key] ?? {};

  useEffect(() => {
    if (!facet) return;
    let cancelled = false;
    readContent(facet.key).then((raw) => {
      if (cancelled) return;
      const id = nextId(raw, facet.prefix);
      setDrafts((previous) => {
        if (previous[facet.key]) return previous;
        const defaults = Object.fromEntries(facet.fields.map((field) => [field.key, field.options?.[0]?.value ?? ""]));
        return { ...previous, [facet.key]: { ...defaults, id } };
      });
    }).catch(() => { if (!cancelled) setStatus(labels.error); });
    return () => { cancelled = true; };
  }, [facet, labels.error]);

  function update(field: string, value: string) {
    setDrafts((previous) => ({ ...previous, [key]: { ...previous[key], [field]: value } }));
    setResult(null);
    setStatus("");
  }

  async function generate(current: EditorFacet) {
    setBusy(true); setStatus(""); setResult(null);
    try {
      const item = createEditorItem(current, values);
      const raw = await readContent(current.key);
      setResult({ ...generateMarkdown(raw, item), key: current.key });
    } catch (error) {
      setStatus(error instanceof Error && error.message === "duplicate" ? labels.duplicate : error instanceof Error && error.message === "invalid" ? labels.invalid : labels.error);
    } finally { setBusy(false); }
  }

  async function copy() {
    if (!result) return;
    try { await navigator.clipboard.writeText(result.snippet); setStatus(labels.copied); }
    catch { setStatus(labels.copyError); }
  }

  function download() {
    if (!result) return;
    const url = URL.createObjectURL(new Blob([result.complete], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `${result.key}.md`; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (!facet) return null;
  return (
    <main className="min-h-screen bg-background text-foreground px-4 py-8 sm:px-8 pb-32">
      <div className="mx-auto max-w-6xl">
        <header className="border-b border-border pb-6 mb-8 flex items-start justify-between gap-4">
          <div><FileCode2 className="size-7 text-primary mb-4" /><h1 className="text-3xl sm:text-4xl font-bold">{labels.title}</h1><p className="mt-3 text-sm text-muted-foreground max-w-2xl">{labels.notice}</p></div>
          <Button variant="outline" asChild><Link to="/">←</Link></Button>
        </header>
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <section className="min-w-0">
            <label htmlFor="editor-facet" className="block text-sm font-medium mb-2">{labels.facet}</label>
            <Select value={key} onValueChange={(value) => { setKey(value); setResult(null); setStatus(""); }} disabled={busy}>
              <SelectTrigger id="editor-facet"><SelectValue /></SelectTrigger>
              <SelectContent>{config.facets.map((entry) => <SelectItem key={entry.key} value={entry.key}>{entry.label}</SelectItem>)}</SelectContent>
            </Select>
            <h2 className="text-lg font-semibold mt-7 mb-4">{labels.subtitle}</h2>
            <form onSubmit={(event) => { event.preventDefault(); void generate(facet); }} className="grid sm:grid-cols-2 gap-5">
              <fieldset disabled={busy} className="contents">
                {facet.fields.map((field) => {
                  const wide = ["textarea", "lines"].includes(field.type) || field.key === "image" || field.key === "url";
                  const id = `editor-${field.key}`;
                  return <div key={`${key}-${field.key}`} className={wide ? "sm:col-span-2 min-w-0" : "min-w-0"}>
                    <label htmlFor={id} className="block text-sm font-medium mb-2">{field.label}{field.required && <span className="text-primary"> *</span>}</label>
                    {field.options ? <Select value={values[field.key] ?? field.options[0]?.value} onValueChange={(value) => update(field.key, value)} required={field.required} disabled={busy}>
                      <SelectTrigger id={id}><SelectValue /></SelectTrigger><SelectContent>{field.options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
                    </Select> : wide && field.type !== "text" && field.type !== "url" ? <Textarea id={id} value={values[field.key] ?? ""} onChange={(event) => update(field.key, event.target.value)} required={field.required} className="min-h-36" /> : <Input id={id} type={field.type} step={field.type === "number" ? "any" : undefined} min={field.min} max={field.max} pattern={field.pattern} required={field.required} value={values[field.key] ?? ""} onChange={(event) => update(field.key, event.target.value)} />}
                    {field.key === "id" && <p className="text-xs text-muted-foreground mt-2">{labels.idNote}</p>}
                    {field.key === "image" && <p className="text-xs text-muted-foreground mt-2">{labels.imageNote}</p>}
                  </div>;
                })}
                <div className="sm:col-span-2 flex gap-3 flex-wrap pt-2">
                  <Button type="submit"><FileCode2 />{busy ? labels.generating : labels.generate}</Button>
                  <Button type="button" variant="ghost" onClick={() => { setDrafts((previous) => { const next = { ...previous }; delete next[key]; return next; }); setResult(null); setStatus(""); }}><RotateCcw />{labels.new}</Button>
                </div>
              </fieldset>
            </form>
          </section>
          <section className="min-w-0 lg:sticky lg:top-8" aria-live="polite">
            <p className="font-mono text-xs text-primary mb-3 break-all">{labels.destination}: content/{key}.md</p>
            <h2 className="font-semibold text-lg mb-4">{labels.snippet}</h2>
            <Textarea aria-label={labels.snippet} readOnly value={result?.snippet ?? ""} className="h-80 sm:h-96 font-mono text-xs bg-card" />
            <div className="flex flex-wrap gap-3 mt-4">
              <Button variant="outline" onClick={copy} disabled={!result || busy}><Copy />{labels.copy}</Button>
              <Button variant="outline" onClick={download} disabled={!result || busy}><Download />{labels.download}</Button>
            </div>
            {status && <p role="status" className="text-sm mt-4">{status}</p>}
            {result && <details className="mt-6 border-b border-border pb-4"><summary className="cursor-pointer text-sm text-primary">{labels.complete}</summary><Textarea readOnly aria-label={labels.complete} value={result.complete} className="mt-4 h-64 font-mono text-xs bg-card" /></details>}
            <p className="text-xs text-muted-foreground leading-relaxed mt-6">{labels.delivery}</p>
            <p className="text-xs text-muted-foreground mt-4">{labels.articles}</p>
          </section>
        </div>
      </div>
    </main>
  );
}