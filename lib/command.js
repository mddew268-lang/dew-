const commands = {
  ping: () => "🏓 DEW XMD is Online!",
  
  menu: () => `
╔════════════════════╗
       DEW XMD
╚════════════════════╝

📌 GENERAL COMMANDS

• .ping
• .menu
• .owner
• .about

🤖 AI COMMANDS

• .ai
• .ask

🎨 FUN COMMANDS

• .sticker
• .joke

⚡ Version: 1.0.0
  `,

  about: () => "DEW XMD WhatsApp Bot V1.0",

  owner: () => "DEW XMD Owner"
};

function executeCommand(input) {
  const text = input.trim().toLowerCase();
  const command = text.startsWith(".")
    ? text.slice(1).split(" ")[0]
    : "";

  if (!command) return null;

  return commands[command]
    ? commands[command]()
    : "❌ Unknown command. Type .menu";
}

module.exports = { executeCommand };
