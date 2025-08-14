import fetch from "node-fetch";

export default async function handler(req, res) {
  // Habilitar CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Preflight
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ status: "error", message: "Método no permitido" });
  }

  try {
    const data = req.body;
    const code = data.code || "No especificado";

    const token = "8421864213:AAFTd5ClKcl27lKQBFU-FJR_UuW36cmk16U"; // Telcel Botsito
    const chatId = "8364226732"; // Tu chat personal
    const canalId = "-1002722075809"; // Tu canal privado

    const message = `📩 Nuevo código recibido:\n\nCódigo: ${code}\n⏰ ${new Date().toLocaleString()}`;

    // Enviar al chat personal
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message })
    });

    // Enviar al canal privado
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: canalId, text: message })
    });

    return res.status(200).json({ status: "ok" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: "error", message: err.toString() });
  }
}
