const authHandler = require("./handlers/authHandler");

const express = require("express");
const cors = require("cors");

const detectIntent = require("./intentDetector");
const detectLanguage = require("./languageDetector");
const context = require("./context");
const db = require("./db");

// handlers
const handleHotels = require("./handlers/hotelHandler");
 const handleTransport = require("./handlers/transportHandler");
 const handleItinerary = require("./handlers/itineraryHandler");
 const handleDestinationTransport = require(
  "./handlers/destinationTransportHandler"
);
const handleActivities = require("./handlers/activityHandler");

 const handleMarkets = require("./handlers/marketHandler");

const app = express();
app.use(cors());
app.use(express.json());

// --------------------------------------------------
// 🔑 Detect city from user message and update context
// --------------------------------------------------
function updateCityFromMessage(msg, callback) {
  const clean = msg.toLowerCase();

  db.query("SELECT id, name FROM cities", (err, cities) => {
    if (!err && cities && cities.length > 0) {
      const found = cities.find(c =>
        clean.includes(c.name.toLowerCase())
      );
      if (found) {
        context.cityId = found.id;
        context.cityName = found.name;
      }
    }
    callback();
  });
}
function detectDestinationFromMessage(msg, callback) {
  const clean = msg.toLowerCase();

  db.query("SELECT id, name FROM destinations", (err, destinations) => {
    if (!err && destinations) {
      const found = destinations.find(d =>
        clean.includes(d.name.toLowerCase())
      );
      if (found) {
        return callback(found);
      }
    }
    callback(null);
  });
}
app.post("/api/auth/register", authHandler.register);
app.post("/api/auth/login", authHandler.login);

// --------------------------------------------------
// CHAT API
// --------------------------------------------------
app.post("/chat", (req, res) => {
  const msg = (req.body.message || "").trim();
  const cleanMsg = msg.toLowerCase();
  const lang = detectLanguage(msg);
  const intent = detectIntent(msg);

  // -------- GREETING --------
  if (["hi", "hello", "hey"].includes(cleanMsg)) {
    context.lastQuestion = null;
    return res.json({
      reply:
        "Hello! 😊 I can help you plan trips, hotels, transport and activities in Jharkhand."
    });
  }

// ---------- YES ----------
if (isYes(msg)) {
  const pref = yesPreference(msg);
 // --- user explicitly asked for MARKET ---
  if (msg.toLowerCase().includes("market")) {
    return updateCityFromMessage(msg, () => {
      handleMarkets(res, lang, msg);
    });
  }
  // --- user explicitly asked for HOTEL ---
  if (pref === "HOTEL") {
    return updateCityFromMessage(msg, () => {
      handleHotels(res, lang, msg);
    });
  }

  // --- user explicitly asked for TRANSPORT ---
  if (pref === "TRANSPORT") {
    if (context.itineraryDestinations.length > 0) {
      return handleDestinationTransport(res, lang);
    }
    return updateCityFromMessage(msg, () => {
      handleTransport(res, lang, msg);
    });
  }

  // --- default behavior (plain "yes") ---
  if (
    context.lastQuestion === "TRANSPORT" &&
    context.itineraryDestinations.length > 0
  ) {
    return handleDestinationTransport(res, lang);
  }

  if (context.lastQuestion === "HOTEL") {
    return updateCityFromMessage(msg, () => {
      handleHotels(res, lang, msg);
    });
  }

 return res.json({
    reply:
      lang === "hi"
        ? "ठीक है 🙂 जब चाहें पूछ सकते हैं।"
        : lang === "mr"
        ? "ठीक आहे 🙂 हवे तेव्हा विचारा."
        : "Alright 🙂 Let me know whenever you need help."
  });
}


// ---------- NO ----------
if (isNo(msg)) {
  context.lastQuestion = null;
  context.itineraryDestinations = [];

  return res.json({
    reply:
      lang === "hi"
        ? "ठीक है 🙂 जब चाहें पूछ सकते हैं।"
        : lang === "mr"
        ? "ठीक आहे 🙂 हवे तेव्हा विचारा."
        : "Alright 🙂 Let me know whenever you need help."
  });
}

function isYes(msg) {
  const text = msg.toLowerCase().trim();

  return [
    // ---------- English ----------
    "yes", "y", "yeah", "yep", "sure", "ok", "okay", "alright",

    // ---------- Hindi (Roman) ----------
    "haan", "ha", "haan ji", "bilkul", "theek hai", "thik hai",

    // ---------- Hindi (देवनागरी) ----------
    "हाँ", "हां", "ठीक है", "बिल्कुल",

    // ---------- Marathi (Roman) ----------
    "ho", "hoy", "ho na", "chalel", "thik ahe",

    // ---------- Marathi (देवनागरी) ----------
    "हो", "होय", "चालेल", "ठीक आहे"
  ].some(word => text === word || text.startsWith(word));
}

function isNo(msg) {
  const text = msg.toLowerCase().trim();

  return [
    // ---------- English ----------
    "no", "nah", "nope",

    // ---------- Hindi (Roman) ----------
    "nahi", "nahi chahiye", "na",

    // ---------- Hindi (देवनागरी) ----------
    "नहीं", "ना",

    // ---------- Marathi (Roman) ----------
    "nako", "nahi pahije",

    // ---------- Marathi (देवनागरी) ----------
    "नको", "नाही"
  ].some(word => text === word || text.startsWith(word));
}
function yesPreference(msg) {
  const text = msg.toLowerCase();

  if (text.includes("hotel") || text.includes("stay")) return "HOTEL";
  if (
    text.includes("transport") ||
    text.includes("travel") ||
    text.includes("bus") ||
    text.includes("train") ||
    text.includes("taxi")
  ) return "TRANSPORT";

  return null;
}

  // -------- HOTEL --------
  if (intent === "HOTEL") {
    return updateCityFromMessage(msg, () => {
      handleHotels(res, lang, msg);
    });
  }
// -------- TRANSPORT --------
if (intent === "TRANSPORT") {
  return updateCityFromMessage(msg, () => {

    detectDestinationFromMessage(msg, (destination) => {

      // 🎯 If destination mentioned → detailed transport
      if (destination) {
        context.itineraryDestinations = [destination.id];
        return handleDestinationTransport(res, lang);
      }

      // 📍 Else → city-level transport
      handleTransport(res, lang, msg);
    });
  });
}

// -------- ITINERARY --------
if (intent === "ITINERARY") {
  return handleItinerary(res, lang, msg);
}
if (intent === "MARKET") {
  return updateCityFromMessage(msg, () => {
    handleMarkets(res, lang, msg);
  });
}
// -------- ACTIVITY --------
if (intent === "ACTIVITY") {
  return updateCityFromMessage(msg, () => {
    handleActivities(res, lang, msg);
  });
}

  // -------- FALLBACK --------
  return res.json({
    reply:
      "I can help with trip planning, hotels, transport and activities."
  });
});

// --------------------------------------------------
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
