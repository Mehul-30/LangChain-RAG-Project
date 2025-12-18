const {
  RecursiveCharacterTextSplitter,
} = require("@langchain/textsplitters");

exports.splitText = async (text) => {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  return await splitter.splitText(text);
};
