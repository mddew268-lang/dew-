const https = require("https");

module.exports = {
  name: "github",
  description: "GitHub profile information",

  execute: async (args) => {
    if (!args || args.length === 0) {
      return "Usage: .github username";
    }

    const username = args[0];

    return new Promise((resolve) => {
      const options = {
        headers: {
          "User-Agent": "DEW-XMD-Bot"
        }
      };

      https.get(
        `https://api.github.com/users/${encodeURIComponent(username)}`,
        options,
        (res) => {
          let data = "";

          res.on("data", chunk => data += chunk);

          res.on("end", () => {
            try {
              const user = JSON.parse(data);

              if (res.statusCode !== 200) {
                return resolve("❌ GitHub user not found!");
              }

              resolve(`
🐙 GITHUB PROFILE

👤 Name: ${user.name || user.login}
🔗 Username: ${user.login}
📦 Repositories: ${user.public_repos}
👥 Followers: ${user.followers}
👣 Following: ${user.following}
🌍 Location: ${user.location || "Unknown"}
🔗 Profile: ${user.html_url}

🤖 DEW XMD
`);
            } catch {
              resolve("❌ Unable to read GitHub profile!");
            }
          });
        }
      ).on("error", () => {
        resolve("❌ Network error!");
      });
    });
  }
};
