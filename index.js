const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason
} = require("@whiskeysockets/baileys");

const P = require("pino");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (text) =>
  new Promise(resolve => rl.question(text, resolve));

async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    logger: P({ level: "silent" }),
    printQRInTerminal: false
  });

  sock.ev.on("creds.update", saveCreds);

  if (!state.creds.registered) {
    const number = await question(
      "Enter WhatsApp number with country code: "
    );

    const code = await sock.requestPairingCode(
      number.replace(/[^0-9]/g, "")
    );

    console.log("\nDEW XMD PAIRING CODE:", code);
    console.log("Enter this code in WhatsApp Linked Devices.");

    rl.close();
  }

  sock.ev.on("connection.update", ({ connection }) => {
    if (connection === "open") {
      console.log("DEW XMD CONNECTED SUCCESSFULLY!");
    }

    if (connection === "close") {
      console.log("Connection closed.");
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];

    if (!msg.message || msg.key.fromMe) return;

    const text = msg.message.conversation ||
      msg.message.extendedTextMessage?.text || "";

    if (text.toLowerCase() === "!ping") {
      await sock.sendMessage(msg.key.remoteJid, {
        text: "DEW XMD is Online! 🚀"
      });
    }

    if (text.toLowerCase() === "!menu") {
      await sock.sendMessage(msg.key.remoteJid, {
        text: `🤖 DEW XMD MENU

1. !ping - Bot Status
2. !menu - Bot Menu

More features coming soon!`
      });
    }
  });
}

startBot().catch(console.error);
