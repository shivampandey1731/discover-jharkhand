function detectLanguage(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("हिंदी") || msg.includes("hindi")) return "hi";
  if (msg.includes("मराठी") || msg.includes("marathi")) return "mr";
  return "en";
}

module.exports = detectLanguage;
