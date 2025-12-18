import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/ask-ai", async (req, res) => {
  const prompt = req.body.prompt;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );

  const data = await response.json();
  res.json({ reply: data.candidates[0].content.parts[0].text });
});

app.listen(process.env.PORT || 3000);
