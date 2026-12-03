const readline = require("readline");
const { executeCommand } = require("./lib/command");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("🤖 DEW XMD Demo Started!");
console.log("Type .menu or .ping");
console.log("Type exit to stop.\n");

rl.on("line", (input) => {
  if (input.trim().toLowerCase() === "exit") {
    console.log("DEW XMD stopped.");
    rl.close();
    return;
  }

  const result = executeCommand(input);

  if (result) console.log(result);
});
