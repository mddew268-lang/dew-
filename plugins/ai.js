module.exports = {
  name: "ai",
  description: "DEW XMD AI Demo",

  execute: (args) => {
    if (!args || args.length === 0) {
      return "🤖 Usage: .ai hello";
    }

    const question = args.join(" ").toLowerCase();

    if (question.includes("hello")) {
      return "Hello! 👋 Welcome to DEW XMD AI!";
    }

    if (question.includes("who are you")) {
      return "I am DEW XMD AI Assistant! 🤖";
    }

    if (question.includes("owner")) {
      return "My owner is ARUSHA DEWMINA 👑";
    }

    if (question.includes("help")) {
      return "I am DEW XMD AI Demo. Ask me something!";
    }

    return "🤖 DEW XMD AI: Interesting question! Tell me more.";
  }
};
