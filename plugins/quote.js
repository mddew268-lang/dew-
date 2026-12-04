const quotes = [
  "Believe in yourself. 💪",
  "Never give up. 🚀",
  "Dream big and work hard. 🔥",
  "Success starts with discipline. ⭐",
  "Every day is a new chance. 🌟"
];

module.exports = {
  name: "quote",
  description: "Get a motivational quote",

  execute: () => {
    const random = Math.floor(Math.random() * quotes.length);
    return `💡 DAILY QUOTE\n\n${quotes[random]}`;
  }
};
