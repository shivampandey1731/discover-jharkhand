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

function handleActivities(res, lang, msg = "") {
  if (!context.cityId) {
    return res.json({
      reply:
        lang === "hi"
          ? "कृपया पहले शहर बताएं।"
          : lang === "mr"
          ? "कृपया आधी शहर सांगा."
          : "Please mention a city first."
    });
  }

  // 1️⃣ Fetch categories dynamically from DB
  db.query(
    "SELECT DISTINCT category FROM activities",
    (err, categories) => {
      if (err || !categories.length) {
        return res.json({ reply: "No activities available." });
      }

      const text = msg.toLowerCase();

      // 2️⃣ Match user input with DB categories
      const matchedCategory = categories.find(c =>
        text.includes(c.category.toLowerCase())
      );

      // 3️⃣ Build SQL dynamically
      let sql = `
        SELECT activity_type, category, ${descCol(lang)} AS d
        FROM activities
        WHERE city_id = ?
      `;
      const params = [context.cityId];

      if (matchedCategory) {
        sql += " AND category = ?";
        params.push(matchedCategory.category);
      }

      // 4️⃣ Fetch activities
      db.query(sql, params, (err, rows) => {
        if (err || !rows.length) {
          return res.json({
            reply:
              lang === "hi"
                ? "इस श्रेणी की कोई गतिविधि उपलब्ध नहीं है।"
                : lang === "mr"
                ? "या प्रकारासाठी कोणतेही उपक्रम उपलब्ध नाहीत."
                : "No activities available for this category."
          });
        }

        let reply =
          lang === "hi"
            ? "🎯 गतिविधियाँ:\n"
            : lang === "mr"
            ? "🎯 उपक्रम:\n"
            : "🎯 Activities:\n";

        rows.forEach(a => {
          reply += `• ${a.activity_type} (${a.category})\n  ${a.d}\n`;
        });

        reply += closingText(lang);
        context.lastQuestion = null;

        res.json({ reply });
      });
    }
  );
}

module.exports = handleActivities;
