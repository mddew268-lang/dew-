const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  Browsers
} = require("@whiskeysockets/baileys");

const P = require("pino");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (q) =>
  new Promise(resolve => rl.question(q, resolve));

let phoneNumber = "";

const delay = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    logger: P({ level: "silent" }),
    browser: Browsers.macOS("Chrome"),
    printQRInTerminal: false
  });

  sock.ev.on("creds.update", saveCreds);

  let pairingRequested = false;

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (
      connection === "connecting" &&
      !state.creds.registered &&
      !pairingRequested
    ) {
      pairingRequested = true;

      try {
        await delay(2000);

        const code = await sock.requestPairingCode(
          phoneNumber
        );

        console.log("\n======================");
        console.log("DEW XMD PAIRING CODE");
        console.log(code);
        console.log("======================\n");

      } catch (err) {
        console.log("Pairing Error:", err.message);
      }
    }

    if (connection === "open") {
      console.log("DEW XMD CONNECTED SUCCESSFULLY!");
    }

    if (connection === "close") {
      const status =
        lastDisconnect?.error?.output?.statusCode;

      console.log("Connection Closed:", status);

      if (status === DisconnectReason.loggedOut) {
        console.log("Session logged out. Please pair again.");
      } else {
        console.log("Restarting connection...");
        setTimeout(startBot, 3000);
      }
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    for (const msg of messages) {
      if (!msg.message || msg.key.fromMe) continue;

      const text =
        msg.message.conversation ||
        msg.message.extendedTextMessage?.text || "";

      if (text.toLowerCase() === "!ping") {
        await sock.sendMessage(msg.key.remoteJid, {
          text: "DEW XMD ONLINE! 🚀"
        });
      }

      if (text.toLowerCase() === "!menu") {
        await sock.sendMessage(msg.key.remoteJid, {
          text: `🤖 DEW XMD MENU

!ping - Bot Status
!menu - Bot Menu

More features coming soon!`
        });
      }
    }
  });
}

async function main() {
  phoneNumber = (await ask(
    "Enter WhatsApp number with country code: "
  )).replace(/[^0-9]/g, "");

  rl.close();

  await startBot();
}

main().catch(console.error);
