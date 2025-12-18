const fs = require("fs/promises");
const { parsePdf } = require("../services/pdfFunctions");
const { splitText } = require("../utils/textSplitter");
const { v4: uuid } = require("uuid");
const { createVectorStore } = require("../db/vectorStore");

exports.uploadDocument = async (req, res) => {
  try {
    console.log("file:", req.file);
    console.log("body:", req.body);

    if (!req.file) {
      return res.status(400).json({
        error: "No PDF file uploaded. Use form-data with key 'pdf'.",
      });
    }

    const text = await parsePdf(req.file.path);

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "No text extracted from PDF" });
    }

    const chunks = await splitText(text);

    const documentId = uuid();
    const metadata = chunks.map(() => ({
      documentId,
      filename: req.file.originalname,
    }));

    // console.log("Upload: calling createVectorStore()");

    await createVectorStore(chunks, metadata);

    res.status(200).json({
      success: true,
      message: "PDF uploaded and indexed successfully",
      id: documentId,
      filename: req.file.originalname,
      totalChunks: chunks.length,
    });

  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message });
  }
};
