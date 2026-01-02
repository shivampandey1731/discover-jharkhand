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

function handleDestinationTransport(res, lang) {
  if (!context.itineraryDestinations.length) {
    return res.json({
      reply:
        lang === "hi"
          ? "यात्रा के लिए कोई परिवहन जानकारी उपलब्ध नहीं है।"
          : lang === "mr"
          ? "प्रवासासाठी वाहतूक माहिती उपलब्ध नाही."
          : "No transport data available for your itinerary."
    });
  }

  const sql = `
    SELECT d.name AS destination,
           t.transport_mode,
           t.duration_minutes,
           t.approx_cost,
           t.frequency,
           t.${descCol(lang)} AS info
    FROM destination_transport t
    JOIN destinations d ON t.destination_id = d.id
    WHERE t.destination_id IN (?)
    ORDER BY d.distance_from_city
  `;

  db.query(sql, [context.itineraryDestinations], (err, rows) => {
    if (err || !rows.length) {
      return res.json({
        reply:
          lang === "hi"
            ? "इस यात्रा के लिए परिवहन डेटा नहीं मिला।"
            : lang === "mr"
            ? "या प्रवासासाठी वाहतूक डेटा सापडला नाही."
            : "No destination-wise transport found."
      });
    }

    let reply =
      lang === "hi"
        ? "🚗 आपकी यात्रा के लिए परिवहन विवरण:\n\n"
        : lang === "mr"
        ? "🚗 तुमच्या प्रवासासाठी वाहतूक माहिती:\n\n"
        : "🚗 Transport details for your trip:\n\n";

    let currentDestination = "";

    rows.forEach(r => {
      if (currentDestination !== r.destination) {
        currentDestination = r.destination;
        reply += `\n${r.destination}:\n`;
      }

      reply +=
        `• ${r.transport_mode} – ${Math.round(r.duration_minutes / 60)} hrs`
        + (r.approx_cost ? ` | ₹${r.approx_cost}` : "")
        + (r.frequency ? ` | ${r.frequency}` : "")
        + `\n  ${r.info}\n`;
    });

    // reset after use
    context.itineraryDestinations = [];
    context.lastQuestion = null;
reply += closingText(lang);

    res.json({ reply });
  });
}

module.exports = handleDestinationTransport;
