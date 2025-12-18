const { FaissStore } = require("@langchain/community/vectorstores/faiss");
const fs = require("fs");
const path = require("path");
const { embeddings } = require("../services/gemini");

const FAISS_DIR = path.join(__dirname, "../faiss_store");

exports.createVectorStore = async (chunks, metadata) => {
  try {
    console.log("FAISS: starting vector store creation");
    console.log("Number of chunks:", chunks.length);

    const vectorStore = await FaissStore.fromTexts(
      chunks,
      metadata,
      embeddings
    );

    console.log("AISS: vectors created, saving to disk...");
    await vectorStore.save(FAISS_DIR);

    console.log("FAISS: store saved at", FAISS_DIR);
    return vectorStore;

  } catch (err) {
    console.error("FAISS ERROR:", err);
    throw err;
  }
};

exports.loadVectorStore = async () => {
  if (!fs.existsSync(FAISS_DIR)) {
    throw new Error("FAISS store not found. Upload a PDF first.");
  }

  return await FaissStore.load(FAISS_DIR, embeddings);
};
