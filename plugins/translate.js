const https = require("https");

module.exports = {
  name: "translate",
  description: "Translate text",

  execute: async (args) => {
    if (!args || args.length < 2) {
      return "Usage: .translate en Hello";
    }

    const language = args[0];
    const text = args.slice(1).join(" ");

    const url =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(text) +
      "&langpair=auto%7C" +
      encodeURIComponent(language);

    return new Promise((resolve) => {
      https.get(url, (res) => {
        let data = "";

        res.on("data", chunk => data += chunk);

        res.on("end", () => {
          try {
            const result = JSON.parse(data);
            resolve(
              "🌍 Translation:\n" +
              result.responseData.translatedText
            );
          } catch {
            resolve("❌ Translation failed!");
          }
        });
      }).on("error", () => {
        resolve("❌ Network error!");
      });
    });
  }
};
