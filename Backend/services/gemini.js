const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const llm = {
  async invoke(prompt) {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    return { content: response.text };
  },
};

const embeddings = {
  async embedDocuments(texts) {
    const vectors = [];

    for (const text of texts) {
      const res = await ai.models.embedContent({
        model: "text-embedding-004",
        contents: [
          {
            role: "user",
            parts: [{ text }],
          },
        ],
      });

      vectors.push(res.embeddings[0].values);
    }

    return vectors;
  },

  async embedQuery(text) {
    const res = await ai.models.embedContent({
      model: "text-embedding-004",
      contents: [
        {
          role: "user",
          parts: [{ text }],
        },
      ],
    });

    return res.embeddings[0].values;
  },
};

module.exports = {
  llm,
  embeddings,
};
