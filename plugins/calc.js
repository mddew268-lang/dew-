module.exports = {
  name: "calc",
  description: "Simple calculator",

  execute: (args) => {
    if (!args || args.length < 3) {
      return "Usage: .calc 10 + 5";
    }

    const a = Number(args[0]);
    const operator = args[1];
    const b = Number(args[2]);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      return "❌ Invalid numbers!";
    }

    let result;

    switch (operator) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        if (b === 0) return "❌ Cannot divide by zero!";
        result = a / b;
        break;
      default:
        return "❌ Use +, -, * or /";
    }

    return `🧮 RESULT: ${result}`;
  }
};
