const { GoogleGenerativeAI } = require("@google/generative-ai");
const Chat = require("../models/Chat.model");
const genAI = new GoogleGenerativeAI(process.env.GEMINI__AI_API);

const isHindi = (text = "") => /[\u0900-\u097F]/.test(text);

exports.generateChat = async function (req, res) {
  try {
    const query = (req.query.q || "").trim();
    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const userId = req.userId;

    // SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();
    req.socket.setNoDelay(true);

    const askInHindi = isHindi(query);
    const prompt = `
You are an Ayurvedic expert. Strictly answer using Ayurvedic knowledge.
If not Ayurvedic, say: "I am an Ayurvedic assistant and cannot answer non-Ayurvedic questions."

Language Rules:
- If input is English → Reply in English only.
- If input is in Hindi script → Reply in Hindi + then same in Roman Hindi.

User Query: ${query}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
    const result = await model.generateContentStream(prompt);

    let fullResponse = "";

    for await (const chunk of result.stream) {
      const text = chunk.text();
      fullResponse += text;
      res.write(`data: ${text}\n\n`); // send chunk immediately
    }

    // Save chat in background (non-blocking)
    await Chat.create({ user: userId, query, response: fullResponse })
    .catch((err) => console.error("DB save error:", err));

    res.write("event: done\ndata: end\n\n");
    res.end();
  } catch (error) {
    console.error("Chat error:", error.message);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    }
  }
};
