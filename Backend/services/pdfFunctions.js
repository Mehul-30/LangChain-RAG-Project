const fs = require("fs").promises;
const pdfParse = require("pdf-parse");

exports.parsePdf = async (filePath) => {
  const buffer = await fs.readFile(filePath);
  const data = await pdfParse(buffer);
  return data.text;
};
