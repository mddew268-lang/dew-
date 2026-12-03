const commands = {
  ping: () => "🏓 DEW XMD is Online!",

  menu: () => `
🤖 DEW XMD MENU

📌 GENERAL
.ping
.menu
.about
.owner

💬 CHAT
.hello
.hi

⚡ DEW XMD V1.0
`,

  about: () => "DEW XMD WhatsApp Bot V1.0 🚀",

  owner: () => `
👑 BOT OWNER DETAILS

Name: ARUSHA DEWMINA
Number: 94750514789
`,

  hello: () => "Hello! Welcome to DEW XMD 👋",

  hi: () => "Hi! DEW XMD is here 🤖"
};

function executeCommand(input) {
  const text = input.trim().toLowerCase();

  if (!text.startsWith(".")) return null;

  const command = text.slice(1).split(/\s+/)[0];

  return commands[command]
    ? commands[command]()
    : "❌ Unknown command. Type .menu";
}

module.exports = { executeCommand };
