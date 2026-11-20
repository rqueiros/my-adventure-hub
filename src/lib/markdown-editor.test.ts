import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createEditorItem, generateMarkdown, nextId, parseDocument, type EditorConfig } from "./markdown-editor";

const config = parseDocument(readFileSync("public/content/admin.md", "utf8")).data as unknown as EditorConfig;
describe("static Markdown editor", () => {
  for (const key of ["books", "events", "projects", "travels", "running", "opinion", "others", "upcoming", "formacoes"]) {
    it(`exports a ${key} item without changing existing content`, () => {
      const facet = config.facets.find((entry) => entry.key === key);
      assert.ok(facet);
      const raw = readFileSync(`public/content/${key}.md`, "utf8");
      const before = parseDocument(raw).data;
      const values = Object.fromEntries(facet.fields.map((field) => [field.key, field.options?.[0]?.value ?? (field.type === "date" ? "2026-11-20" : field.type === "number" ? "20" : field.type === "url" ? "https://example.com" : field.key === "image" ? "/images/test.jpg" : field.key === "time" ? "1:38:42" : field.key === "topics" ? "Primeiro\nSegundo" : 'Texto: "teste"\nOutra linha')]));
      values.id = nextId(raw, facet.prefix);
      const item = createEditorItem(facet, values);
      const output = generateMarkdown(raw, item);
      const after = parseDocument(output.complete).data;
      assert.deepEqual(after, { ...before, items: [...before.items as unknown[], item] });
      assert.deepEqual(parseDocument(`---\nitems:\n${output.snippet}---\n`).data.items, [item]);
      if (key === "running") assert.equal(item.year, 2026);
      if (key === "formacoes") assert.deepEqual(item.topics, ["Primeiro", "Segundo"]);
      assert.equal(readFileSync(`public/content/${key}.md`, "utf8"), raw);
    });
  }
  it("rejects an existing identifier", () => {
    assert.throws(() => generateMarkdown('---\nitems:\n  - id: b1\n---\n', { id: "b1" }), /duplicate/);
  });
  it("preserves training inquiry configuration and Markdown body", () => {
    const raw = '---\ninquiry:\n  subject: PEDIDO RICARDOQUEIROS.COM\nitems: []\n---\n# Notas\n';
    const output = generateMarkdown(raw, { id: "f9" });
    assert.deepEqual(parseDocument(output.complete).data.inquiry, { subject: "PEDIDO RICARDOQUEIROS.COM" });
    assert.equal(parseDocument(output.complete).body, "# Notas\n");
  });
  it("rejects unsupported categories", () => {
    const facet = config.facets.find((entry) => entry.key === "events");
    assert.ok(facet);
    assert.throws(() => createEditorItem(facet, { id: "e9", title: "Teste", date: "2026-11-20", kind: "invalid" }), /invalid/);
  });
});