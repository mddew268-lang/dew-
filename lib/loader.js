const fs = require("fs");
const path = require("path");

const plugins = new Map();

function loadPlugins() {
  const folder = path.join(__dirname, "../plugins");

  const files = fs.readdirSync(folder)
    .filter(file => file.endsWith(".js"));

  for (const file of files) {
    const plugin = require(path.join(folder, file));

    if (!plugin.name || typeof plugin.execute !== "function") {
      console.log(`Invalid plugin: ${file}`);
      continue;
    }

    plugins.set(plugin.name.toLowerCase(), plugin);

    console.log(`Loaded plugin: ${plugin.name}`);
  }

  return plugins;
}

function runCommand(input) {
  const text = input.trim();

  if (!text.startsWith(".")) return null;

  const command = text.slice(1).split(/\s+/)[0].toLowerCase();

  const plugin = plugins.get(command);

  if (!plugin) {
    return "❌ Unknown command. Type .menu";
  }

  return plugin.execute();
}

module.exports = {
  loadPlugins,
  runCommand
};
