function closingText(lang) {
  return (
    lang === "hi"
      ? "\nक्या मैं आपकी किसी और चीज़ में मदद कर सकता हूँ? 😊\nहोटल, परिवहन, बाज़ार या गतिविधियाँ?"
      : lang === "mr"
      ? "\nमी अजून कशात मदत करू शकतो? 😊\nहॉटेल, वाहतूक, बाजार किंवा उपक्रम?"
      : "\nCan I help you with anything else? 😊\nHotels, transport, markets or activities?"
  );
}

module.exports = closingText;
