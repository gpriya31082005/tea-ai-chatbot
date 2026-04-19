const getTeaRecommendation = (message) => {
  const userMessage = message.toLowerCase();

  if (userMessage.includes("tea")) {
    return "We have Green Tea, Black Tea, and Masala Tea. What do you prefer?";
  }

  if (userMessage.includes("cold")) {
    return "Try our Ice Lemon Tea 🍋";
  }

  if (userMessage.includes("energy")) {
    return "Strong Black Tea is perfect for energy ⚡";
  }

  return "Sorry, I couldn't understand. Can you rephrase?";
};

module.exports = { getTeaRecommendation };