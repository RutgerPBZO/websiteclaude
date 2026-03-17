// app/chat/page.tsx  (of src/app/chat/page.tsx)
"use client";
import { useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);

  async function send() {
    const msg = input.trim();
    if (!msg) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });
      const data = await res.json();
      const reply = data.reply || data.message || JSON.stringify(data);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Er ging iets mis. Probeer het zo nog eens." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <h1>Projectteam Chat (PoC)</h1>

      <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, minHeight: 220 }}>
        {messages.length === 0 ? (
          <p style={{ opacity: 0.7 }}>Stel je eerste vraag…</p>
        ) : (
          messages.map((m, i) => (
            <div key={i} style={{ whiteSpace: "pre-wrap", margin: "8px 0" }}>
              <b>{m.role === "user" ? "Jij" : "Bot"}:</b> {m.content}
            </div>
          ))
        )}
        {loading && <div style={{ opacity: 0.7 }}>Bot is aan het typen…</div>}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          rows={2}
          placeholder="Typ je vraag en druk op Enter"
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={send} disabled={loading} style={{ padding: "8px 16px" }}>
          Stuur
        </button>
      </div>

      <p style={{ fontSize: 12, opacity: 0.7, marginTop: 8 }}>
        Je API-sleutel blijft veilig op de server; deze pagina praat alleen met <code>/api/chat</code>.
      </p>
    </main>
  );
}
