// server.js — Servidor OPCIONAL para el English Battle con IA real.
// La llave de la API NUNCA va dentro de la app: vive aquí, en el servidor.
//
// Uso (Node 18 o superior):
//   export ANTHROPIC_API_KEY="tu_llave"      (Windows PowerShell: $env:ANTHROPIC_API_KEY="tu_llave")
//   node server.js
// Luego sube este archivo a un hosting (Render, Railway, Fly.io, etc.),
// y pon la URL en index.html:   const AI_ENDPOINT = "https://tu-servidor.com/battle";

const http = require("http");

const KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const PORT = process.env.PORT || 3000;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function send(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json", ...CORS });
  res.end(JSON.stringify(obj));
}

http
  .createServer((req, res) => {
    if (req.method === "OPTIONS") {
      res.writeHead(204, CORS);
      return res.end();
    }
    if (req.method !== "POST" || req.url !== "/battle") {
      return send(res, 404, { error: "not found" });
    }
    if (!KEY) return send(res, 500, { error: "Falta ANTHROPIC_API_KEY" });

    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > 20000) req.destroy(); // límite de tamaño
    });
    req.on("end", async () => {
      try {
        const { topic, position, turn, messages } = JSON.parse(raw);
        const opponent = position === "for" ? "against" : "for";
        const system =
          `You are the opponent in an English debate inside VibeSpeak, a language-learning app for Spanish-speaking students. ` +
          `Topic: "${String(topic).slice(0, 200)}". You argue ${opponent} the statement. ` +
          `Reply ONLY in English, 2-4 short punchy sentences, with a rhetorical question or a challenge. ` +
          (turn >= 4
            ? `This is the final turn: after your reply, add a short feedback in Spanish (vocabulary, fluency, arguments, 1-10 each) and encourage the student warmly.`
            : `Do not give feedback yet.`);

        const clean = (Array.isArray(messages) ? messages : [])
          .slice(-12)
          .map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content).slice(0, 1500),
          }));

        const r = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": KEY,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({ model: MODEL, max_tokens: 500, system, messages: clean }),
        });
        const data = await r.json();
        const reply = data.content && data.content[0] && data.content[0].text;
        if (!reply) return send(res, 502, { error: "sin respuesta", detail: data });
        send(res, 200, { reply });
      } catch (e) {
        send(res, 400, { error: String(e.message || e) });
      }
    });
  })
  .listen(PORT, () => console.log("VibeSpeak Battle server en puerto " + PORT));
