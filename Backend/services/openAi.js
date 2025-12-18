const { ChatOpenAI, OpenAIEmbeddings } = require("@langchain/openai");

const llm = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  temperature: 0.7,
});

const embeddings = new OpenAIEmbeddings({
  apiKey: process.env.OPENAI_API_KEY,
});

module.exports = {
  llm,
  embeddings,
};
