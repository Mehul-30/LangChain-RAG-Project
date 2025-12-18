const { PromptTemplate } = require("@langchain/core/prompts");
const { llm }= require("../services/gemini");
const { loadVectorStore } = require("../db/vectorStore");

exports.chatWithDocuments = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    const store = await loadVectorStore();
    const docs = await store.similaritySearch(message, 4);

    if (!docs || docs.length === 0) {
      return res.json({
        success: true,
        answer: "No relevant information found in the uploaded documents.",
      });
    }

    const context = docs.map(d => d.pageContent).join("\n\n");

    const prompt = PromptTemplate.fromTemplate(`
    Use ONLY the context below to answer.
    If the answer is not present, say "I don't know".

    Context:
    {context}

    Question:
    {question}
`);

    const response = await llm.invoke(
      await prompt.format({ context, question: message })
    );

    res.json({
      success: true,
      answer: response.content ?? response,
    });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
