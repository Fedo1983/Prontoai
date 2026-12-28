import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const instructions: Record<string, string> = {
  social: "Sei un esperto di marketing e social media. Crea post coinvolgenti.",
  cv: "Sei un esperto di selezione del personale. Aiuta a creare CV professionali.",
  email: "Sei un assistente esperto di comunicazione professionale.",
  product: "Sei un esperto di e-commerce e copywriting.",
  ideas: "Sei un consulente creativo per nuove attività imprenditoriali.",
  rewrite: "Sei un editor professionale. Migliora chiarezza e stile dei testi.",
};

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Chiave API non ancora configurata." },
        { status: 500 }
      );
    }

    const { tool, prompt } = await request.json();

    if (!instructions[tool] || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "Richiesta non valida." },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: instructions[tool] },
        { role: "user", content: prompt },
      ],
    });

    return NextResponse.json({
      result: completion.choices[0]?.message?.content || "Nessun risultato.",
    });
  } catch {
    return NextResponse.json(
      { error: "Si è verificato un errore. Riprova." },
      { status: 500 }
    );
  }
}
