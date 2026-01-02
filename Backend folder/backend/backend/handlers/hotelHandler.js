const db = require("../db");
const context = require("../context");
const { detectBudget } = require("../utils");
const closingText = require("../helpers/closingText");
function descCol(lang) {
  return lang === "hi"
    ? "description_hi"
    : lang === "mr"
    ? "description_mr"
    : "description_en";
}

function handleHotels(res, lang, msg) {
  if (!context.cityId) {
    return res.json({ reply: "Please mention a city first." });
  }

  const budget = detectBudget(msg);

  let sql =
    `SELECT name, phone, address, ${descCol(lang)} AS d
     FROM hotels
     WHERE city_id = ?`;

  const params = [context.cityId];

  if (budget) {
    sql += " AND budget_level = ?";
    params.push(budget);
  }

  db.query(sql, params, (err, data) => {

    // ---- fallback when budget not found ----
    if (!err && budget && data.length === 0) {
      return db.query(
        `SELECT name, phone, address, ${descCol(lang)} AS d
         FROM hotels
         WHERE city_id = ?`,
        [context.cityId],
        (_, all) => {
          let reply =
            `No ${budget.toLowerCase()} hotels available in ${context.cityName}. Showing available options:\n\n`;

          all.forEach(h => {
            reply += `• ${h.name} (${h.phone})\n  ${h.address}\n`;
          });

        context.lastQuestion = null;
         reply += closingText(lang);
          res.json({ reply });
        }
      );
    }

    if (err || !data.length) {
      return res.json({ reply: "No hotel data available." });
    }

    let reply = "Hotel suggestions 🏨:\n";
    data.forEach(h => {
      reply += `• ${h.name} (${h.phone})\n  ${h.address}\n`;
    });

     context.lastQuestion = null;
         reply += closingText(lang);

    res.json({ reply });
  });
}

module.exports = handleHotels;
