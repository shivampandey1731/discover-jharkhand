const db = require("../db");
const context = require("../context");
const closingText = require("../helpers/closingText");

function descCol(lang) {
  return lang === "hi"
    ? "description_hi"
    : lang === "mr"
    ? "description_mr"
    : "description_en";
}

function handleMarkets(res, lang, msg = "") {

  // Ensure city is known
  if (!context.cityId) {
    return res.json({
      reply:
        lang === "hi"
          ? "कृपया पहले शहर का नाम बताएं।"
          : lang === "mr"
          ? "कृपया आधी शहर सांगा."
          : "Please mention a city first."
    });
  }

  db.query(
    `SELECT name, ${descCol(lang)} AS d
     FROM local_markets
     WHERE city_id = ?`,
    [context.cityId],
    (err, rows) => {

      if (err || !rows.length) {
        return res.json({
          reply:
            lang === "hi"
              ? "इस शहर के लिए कोई बाज़ार जानकारी उपलब्ध नहीं है।"
              : lang === "mr"
              ? "या शहरासाठी बाजार माहिती उपलब्ध नाही."
              : "No market data available for this city."
        });
      }

      let reply =
        lang === "hi"
          ? "🛍️ स्थानीय बाज़ार:\n"
          : lang === "mr"
          ? "🛍️ स्थानिक बाजार:\n"
          : "🛍️ Local markets:\n";

      rows.forEach(m => {
        reply += `• ${m.name} – ${m.d}\n`;
      });

      reply += closingText(lang);
      context.lastQuestion = null;

      res.json({ reply });
    }
  );
}

module.exports = handleMarkets;
