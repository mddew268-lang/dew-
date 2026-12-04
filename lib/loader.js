const fs = require("fs");
const path = require("path");

const plugins = new Map();

function loadPlugins() {
  const folder = path.join(__dirname, "../plugins");

  const files = fs.readdirSync(folder)
    .filter(file => file.endsWith(".js"));

  for (const file of files) {
    try {
      const plugin = require(path.join(folder, file));

      if (
        !plugin.name ||
        typeof plugin.execute !== "function"
      ) {
        console.log(`❌ Invalid plugin: ${file}`);
        continue;
      }

      plugins.set(plugin.name.toLowerCase(), plugin);

      console.log(`✅ Loaded: ${plugin.name}`);
    } catch (error) {
      console.log(`❌ Plugin Error: ${file}`);
      console.log(error.message);
    }
  }

  return plugins;
}

function runCommand(input) {
  const text = input.trim();

  if (!text.startsWith(".")) return null;

  const parts = text.slice(1).trim().split(/\s+/);

  const command = parts.shift().toLowerCase();
  const args = parts;

  const plugin = plugins.get(command);

  if (!plugin) {
    return "❌ Unknown command. Type .menu";
  }

  try {
    return plugin.execute(args);
  } catch (error) {
    console.log("Command Error:", error.message);
    return "❌ Something went wrong!";
  }
}

module.exports = {
  loadPlugins,
  runCommand
};
