"use client";

import { useState } from "react";

const tools = [
  { id: "social", name: "Post per social", prompt: "Scrivi un post efficace per i social." },
  { id: "cv", name: "Curriculum vitae", prompt: "Aiutami a creare o migliorare il mio CV." },
  { id: "email", name: "Email professionale", prompt: "Scrivi un'email professionale." },
  { id: "product", name: "Descrizione prodotto", prompt: "Crea una descrizione convincente di un prodotto." },
  { id: "ideas", name: "Idee per attività", prompt: "Suggerisci idee pratiche per una nuova attività." },
  { id: "rewrite", name: "Migliora un testo", prompt: "Riscrivi e migliora il testo che ti fornirò." },
];

export default function Home() {
  const [tool, setTool] = useState(tools[0]);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    if (!input.trim()) {
      alert("Scrivi prima cosa ti serve!");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: tool.id, prompt: input }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Errore durante la generazione");
      setResult(data.result);
    } catch (error) {
      setResult(error instanceof Error ? error.message : "Si è verificato un errore.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 850, margin: "0 auto", padding: "48px 22px" }}>
      <header style={{ textAlign: "center", marginBottom: 42 }}>
        <div style={{ fontSize: 42, fontWeight: 800, color: "#315efb" }}>ProntoAI</div>
        <p>Il tuo assistente intelligente, sempre pronto ad aiutarti.</p>
      </header>

      <section style={{ background: "white", padding: 26, borderRadius: 18, boxShadow: "0 8px 30px #17203312" }}>
        <h1 style={{ marginTop: 0 }}>Cosa vuoi creare oggi?</h1>

        <label htmlFor="tool">Scegli uno strumento</label>
        <select
          id="tool"
          value={tool.id}
          onChange={(event) => setTool(tools.find((item) => item.id === event.target.value) || tools[0])}
          style={{ display: "block", width: "100%", padding: 13, margin: "10px 0 20px", borderRadius: 9, border: "1px solid #ccd2df" }}
        >
          {tools.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>

        <label htmlFor="prompt">Descrivi cosa ti serve</label>
        <textarea
          id="prompt"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={tool.prompt}
          rows={6}
          style={{ display: "block", width: "100%", padding: 14, margin: "10px 0 18px", borderRadius: 9, border: "1px solid #ccd2df", resize: "vertical" }}
        />

        <button
          onClick={generate}
          disabled={loading}
          style={{ width: "100%", padding: 15, border: 0, borderRadius: 10, background: "#315efb", color: "white", fontWeight: 700 }}
        >
          {loading ? "Sto preparando..." : "Genera con ProntoAI"}
        </button>

        {result && (
          <div style={{ marginTop: 24, padding: 18, background: "#f5f7fb", borderRadius: 10, whiteSpace: "pre-wrap" }}>
            <h2>Il tuo risultato</h2>
            {result}
          </div>
        )}
      </section>

      <footer style={{ textAlign: "center", marginTop: 30, color: "#667085", fontSize: 13 }}>
        ProntoAI · Idee, testi e lavoro più semplici.
      </footer>
    </main>
  );
}
