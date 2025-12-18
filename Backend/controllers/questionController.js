const llm = require("../services/gemini");

exports.generateQuestions = async (req, res) => {
  const { text, count = 5 } = req.body;

  const response = await llm.invoke(
    `Generate ${count} questions from the following content:\n${text}`
  );

  res.json({ questions: response.content });
};
