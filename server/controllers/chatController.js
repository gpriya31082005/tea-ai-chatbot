const { getTeaRecommendation } = require("../services/aiService");

const chatResponse = (req, res) => {
  const userMessage = req.body.message;

  const reply = getTeaRecommendation(userMessage);

  res.json({ reply });
};

module.exports = { chatResponse };