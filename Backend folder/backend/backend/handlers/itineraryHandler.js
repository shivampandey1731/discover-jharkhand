const db = require("../db");
const context = require("../context");
const { extractDays, randomPick } = require("../utils");

function descCol(lang) {
  return lang === "hi"
    ? "description_hi"
    : lang === "mr"
    ? "description_mr"
    : "description_en";
}

function handleItinerary(res, lang, msg) {
  const clean = msg.toLowerCase();

  db.query("SELECT * FROM cities", (err, cities) => {
    if (err || !cities.length) {
      return res.json({ reply: "City data not available." });
    }

    const city = cities.find(c =>
      clean.includes(c.name.toLowerCase())
    );

    if (!city) {
      return res.json({
        reply:
          lang === "hi"
            ? "यह शहर हमारे डेटाबेस में नहीं मिला।"
            : lang === "mr"
            ? "हे शहर आमच्या डेटाबेसमध्ये सापडले नाही."
            : "I couldn’t find this city in our database."
      });
    }

    // store city in context
    context.cityId = city.id;
    context.cityName = city.name;
    context.itineraryDestinations = [];

    const requestedDays = extractDays(msg);
    const finalDays = Math.min(requestedDays, city.ideal_days);

    db.query(
      `SELECT id, name, distance_from_city, ${descCol(lang)} AS d
       FROM destinations
       WHERE city_id = ?
       ORDER BY distance_from_city`,
      [city.id],
      (err, places) => {
        if (err || !places.length) {
          return res.json({ reply: "No destinations found." });
        }

        db.query(
          `SELECT ${descCol(lang)} AS a
           FROM activities
           WHERE city_id = ?`,
          [city.id],
          (err, activities) => {
            if (err) activities = [];

            let reply = "";

            // ✅ FIXED DAYS LOGIC (ONLY CHANGE)
            if (requestedDays > city.ideal_days) {
              reply +=
                lang === "hi"
                  ? `नोट: आपने ${requestedDays} दिनों की यात्रा मांगी है, लेकिन ${city.name} को देखने के लिए ${city.ideal_days} दिन पर्याप्त हैं। नीचे ${city.ideal_days} दिनों की संतुलित यात्रा योजना दी गई है।\n\n`
                  : lang === "mr"
                  ? `टीप: तुम्ही ${requestedDays} दिवसांची योजना मागितली आहे, पण ${city.name} साठी ${city.ideal_days} दिवस पुरेसे आहेत. खाली ${city.ideal_days} दिवसांची संतुलित प्रवास योजना दिली आहे.\n\n`
                  : `Note: You requested a ${requestedDays}-day trip, but ${city.ideal_days} days are sufficient to explore ${city.name}. Below is a well-balanced ${city.ideal_days}-day itinerary.\n\n`;
            }

          reply += randomPick(
  lang === "hi"
    ? [
        "यहाँ आपकी यात्रा योजना है 🌿\n\n",
        "आपकी झारखंड यात्रा के लिए यह योजना तैयार की गई है 😊\n\n",
        "प्रकृति और संस्कृति से भरपूर आपकी यात्रा योजना 🌄\n\n"
      ]
    : lang === "mr"
    ? [
        "तुमच्यासाठी प्रवास योजना तयार केली आहे 🌿\n\n",
        "झारखंडमधील तुमच्या प्रवासासाठी ही योजना आहे 😊\n\n",
        "निसर्ग आणि संस्कृती अनुभवण्यासाठी प्रवास योजना 🌄\n\n"
      ]
    : [
        "Here’s a travel plan you’ll enjoy 🌿\n\n",
        "I’ve prepared a balanced itinerary for your trip 😊\n\n",
        "This itinerary blends nature and culture perfectly 🌄\n\n"
      ]
);


            let p = 0, a = 0;

            for (let day = 1; day <= finalDays; day++) {
              reply +=
                lang === "hi" ? `दिन ${day}:\n`
                : lang === "mr" ? `दिवस ${day}:\n`
                : `Day ${day}:\n`;

              for (let i = 0; i < 2 && places[p]; i++) {
                reply += `• ${places[p].name} – ${places[p].d}\n`;
                context.itineraryDestinations.push(places[p].id);
                p++;
              }

              if (activities.length) {
                reply +=
                  lang === "hi" ? "  गतिविधि:\n"
                  : lang === "mr" ? "  उपक्रम:\n"
                  : "  Activity:\n";
                reply += `  - ${activities[a].a}\n`;
                a = (a + 1) % activities.length;
              }

              reply += "\n";
            }

            reply +=
              lang === "hi"
                ? "क्या आप होटल या परिवहन विवरण चाहते हैं?"
                : lang === "mr"
                ? "हॉटेल किंवा वाहतूक माहिती पाहिजे का?"
                : "Would you like hotel or transport details?";

            context.lastQuestion = "TRANSPORT";
            res.json({ reply });
          }
        );
      }
    );
  });
}

module.exports = handleItinerary;
