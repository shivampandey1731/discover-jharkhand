const db = require("../db");
const context = require("../context");
const { detectTransportType } = require("../utils");

function descCol(lang) {
  return lang === "hi"
    ? "description_hi"
    : lang === "mr"
    ? "description_mr"
    : "description_en";
}

function handleTransport(res, lang, msg) {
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

  const type = detectTransportType(msg);

  let sql = `
    SELECT transport_type, station_name, ${descCol(lang)} AS d
    FROM transport_options
    WHERE city_id = ?
  `;

  const params = [context.cityId];

  if (type) {
    sql += " AND transport_type = ?";
    params.push(type);
  }

  db.query(sql, params, (err, data) => {
    // 🔁 fallback: specific type not found → show all
    if (!err && type && data.length === 0) {
      return handleTransport(res, lang, "");
    }

    if (err || !data.length) {
      return res.json({
        reply:
          lang === "hi"
            ? "परिवहन जानकारी उपलब्ध नहीं है।"
            : lang === "mr"
            ? "वाहतूक माहिती उपलब्ध नाही."
            : "No transport data available."
      });
    }

    let reply =
      lang === "hi"
        ? "🚗 परिवहन विकल्प:\n"
        : lang === "mr"
        ? "🚗 वाहतूक पर्याय:\n"
        : "🚗 Transport options:\n";

    data.forEach(t => {
      reply += `• ${t.transport_type}`;
      if (t.station_name) reply += ` (${t.station_name})`;
      reply += `\n  ${t.d}\n`;
    });

    context.lastQuestion = null;
    res.json({ reply });
  });
}

module.exports = handleTransport;
