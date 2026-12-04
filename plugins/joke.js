const jokes = [
  "😂 Programmer kenekge favorite place eka? Java Cafe!",
  "🤣 Computer eka doctor kenek lagata giye virus ekak haduna nisa!",
  "😆 Why do programmers love dark mode? Because light attracts bugs!",
  "😂 WiFi nathi unama phone ekath duk wenawa!",
  "🤣 Bug ekak fix karanna gihin bugs 10k haduna!"
];

module.exports = {
  name: "joke",
  description: "Get a random joke",

  execute: () => {
    const random = Math.floor(Math.random() * jokes.length);
    return jokes[random];
  }
};
