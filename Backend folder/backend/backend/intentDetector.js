const intents = [
  {
    name: "ITINERARY",
    keywords: ["plan", "trip", "travel", "visit", "place", "days", "tour"]
  },
  {
    name: "HOTEL",
    keywords: ["hotel", "stay", "homestay", "room", "accommodation"]
  },
  {
    name: "TRANSPORT",
    keywords: ["transport", "reach", "bus", "train", "taxi"]
  },
  {
    name: "MARKET",
    keywords: ["market", "shop", "shopping", "handicraft", "local"]
  },
  {
    name: "ACTIVITY",
    keywords: [
      "activity",
      "activities",
      "things to do",
      "trekking",
      "temple",
      "nature",
      "religious",
      "adventure"
    ]
  }
];

function detectIntent(message) {
  const text = message.toLowerCase();

  let bestIntent = "GENERAL";
  let maxScore = 0;

  intents.forEach(intent => {
    let score = 0;

    intent.keywords.forEach(word => {
      if (text.includes(word)) score++;
    });

    if (score > maxScore) {
      maxScore = score;
      bestIntent = intent.name;
    }
  });

  return bestIntent;
}

module.exports = detectIntent;
