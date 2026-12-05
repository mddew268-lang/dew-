const readline = require("readline");
const { loadPlugins, runCommand } = require("./lib/loader");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function main() {
  console.log("🤖 DEW XMD V1.0");

  loadPlugins();

  console.log("\n✅ All plugins loaded!");
  console.log("Type .menu to see commands.");
  console.log("Type exit to stop.\n");

  rl.on("line", async (input) => {
    if (input.trim().toLowerCase() === "exit") {
      console.log("DEW XMD stopped.");
      rl.close();
      return;
    }

    try {
      const result = await runCommand(input);

      if (result) {
        console.log("\n" + result + "\n");
      }
    } catch (error) {
      console.log("❌ Error:", error.message);
    }
  });
}

main();
