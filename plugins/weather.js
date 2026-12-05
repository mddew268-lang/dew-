const https = require("https");

module.exports = {
  name: "weather",
  description: "Get weather information",

  execute: async (args) => {
    if (!args || args.length === 0) {
      return "Usage: .weather Colombo";
    }

    const city = args.join(" ");

    const url =
      "https://wttr.in/" +
      encodeURIComponent(city) +
      "?format=j1";

    return new Promise((resolve) => {
      https.get(url, (res) => {
        let data = "";

        res.on("data", chunk => data += chunk);

        res.on("end", () => {
          try {
            const weather = JSON.parse(data);
            const current = weather.current_condition[0];

            resolve(`
🌦️ WEATHER REPORT

📍 City: ${city}
🌡️ Temperature: ${current.temp_C}°C
💧 Humidity: ${current.humidity}%
🌬️ Wind: ${current.windspeedKmph} km/h
☁️ Condition: ${current.weatherDesc[0].value}

🤖 DEW XMD
`);
          } catch {
            resolve("❌ Weather information unavailable!");
          }
        });
      }).on("error", () => {
        resolve("❌ Network error!");
      });
    });
  }
};
