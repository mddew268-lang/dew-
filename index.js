console.log(`
╔══════════════════════════╗
║       DEW XMD BOT        ║
║      Version 1.0.0       ║
║       Bot Started        ║
╚══════════════════════════╝
`);

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('DEW XMD is ready!');
console.log('Type exit to stop the bot.');

rl.on('line', (input) => {
  if (input.toLowerCase() === 'exit') {
    console.log('DEW XMD stopped.');
    process.exit(0);
  }

  console.log('DEW XMD:', input);
});
