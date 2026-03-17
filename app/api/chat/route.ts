// app/api/chat/route.ts  (of src/app/api/chat/route.ts)
export const runtime = "nodejs";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

/**
 * GET = debug endpoint om te checken of de env var beschikbaar is in deze deployment.
 * Let op: we sturen NOOIT de sleutel terug, alleen een boolean.
 */
export async function GET() {
  const hasKey = !!OPENAI_API_KEY;
  return new Response(JSON.stringify({ status: "ok", hasOpenAIKey: hasKey }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

/**
 * POST = simpele chat-call naar OpenAI (zonder documenten).
 * Body: { "message": "je vraag" }
 */
export async function POST(req: Request) {
  try {
    if (!OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Server misconfig: OPENAI_API_KEY ontbreekt" }),
        { status: 500, headers: { "content-type": "application/json" } }
      );
    }

    const body = await req.json().catch(() => null);
    const userMessage =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!userMessage) {
      return new Response(
        JSON.stringify({ error: "Voer een message (tekst) mee in de body" }),
        { status: 400, headers: { "content-type": "application/json" } }
      );
    }

    // Payload voor de Responses API
    const payload = {
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "Je bent een behulpzame projectbot. Antwoord kort, duidelijk en feitelijk.",
        },
        { role: "user", content: userMessage },
      ],
    };

    const r = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        authorization: `Bearer ${OPENAI_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!r.ok) {
      const errText = await r.text();
      return new Response(
        JSON.stringify({ error: "OpenAI error", details: errText }),
        { status: 502, headers: { "content-type": "application/json" } }
      );
    }

    const data = await r.json();

    // Tekst eruit halen (Responses API geeft vaak 'output_text' mee)
    const text =
      data.output_text ??
      (Array.isArray(data.output)
        ? data.output
            .map((p: any) =>
              Array.isArray(p?.content)
                ? p.content
                    .map(
                      (c: any) =>
                        c?.text?.value || c?.text || c?.string_value || ""
                    )
                    .join("")
                : ""
            )
            .join("\n")
        : "");

    return new Response(
      JSON.stringify({ reply: text || "[Leeg antwoord ontvangen]" }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  } catch (e: any) {
    return new Response(
      JSON.stringify({
        error: "Onverwachte serverfout",
        details: e?.message || String(e),
      }),
      { status: 500, headers: { "content-type": "application/json" } }
    );
  }
}
