function extractDays(msg) {
  const match = msg.toLowerCase().match(/(\d+)\s*day/);
  if (!match) return null;
  return parseInt(match[1]);
}

function extractLocation(msg) {
  msg = msg.toLowerCase();
  if (msg.includes("netarhat")) return "netarhat";
  if (msg.includes("ranchi")) return "ranchi";
  return "jharkhand";
}

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function detectBudget(msg = "") {
  const text = msg.toLowerCase();

  if (
    text.includes("budget") ||
    text.includes("cheap") ||
    text.includes("low cost") ||
    text.includes("low-cost") ||
    text.includes("low budget") ||
    text.includes("low-budget")
  ) {
    return "Budget";
  }

  if (
    text.includes("mid range") ||
    text.includes("mid-range") ||
    text.includes("medium")
  ) {
    return "Mid";
  }

  if (
    text.includes("premium") ||
    text.includes("luxury") ||
    text.includes("high end") ||
    text.includes("high-end") ||
    text.includes("high")
  ) {
    return "Premium";
  }

  return null;
}

function detectTransportType(msg) {
  const text = msg.toLowerCase();

  if (text.includes("train") || text.includes("rail")) return "Railway";
  if (text.includes("bus")) return "Bus";
  if (text.includes("taxi") || text.includes("cab")) return "Taxi";
  if (text.includes("auto")) return "Auto";

  return null;
}

module.exports = {
  extractDays,
  extractLocation,
  randomPick,
  detectBudget,
  detectTransportType
};
