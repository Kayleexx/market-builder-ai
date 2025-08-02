// Required for ES module __dirname workaround
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

import inquirer from "inquirer";
import { config } from "dotenv";
import chalk from "chalk";

import { parseStrategy } from "../agent/strategyParser";
import { generateScript } from "../agent/scriptGenerator";
import { runRSIStrategy } from "../trading/strategyRunner";
import { MockExchange } from "../trading/functions";

// Fix __dirname manually for ES module compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config();

async function main() {
  console.log("📈 Welcome to Market Builder AI\n");

  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "Choose an option:",
      choices: [
        "Generate code from natural language strategy",
        "Run built-in RSI/EMA strategy",
      ],
    },
  ]);

  if (action === "Generate code from natural language strategy") {
    const { userStrategy } = await inquirer.prompt([
      {
        type: "input",
        name: "userStrategy",
        message: "🧠 Describe your trading strategy:",
      },
    ]);

    console.log("\n🧪 Parsing your strategy...");
    let parsed;
    try {
      parsed = await parseStrategy(userStrategy);
      console.log("✅ Strategy breakdown:");
      console.log("- Indicators:", parsed.indicators.join(", "));
      console.log("- Conditions:", parsed.conditions.join("; "));
      console.log("- Action:", parsed.action);
    } catch (e) {
      console.error("\n❌ Failed to parse your strategy:\n", e);
      return;
    }

    console.log("\n🛠️ Generating TypeScript strategy code...");
    const code = generateScript(parsed);

    console.log("\n📜 Generated strategy code:\n");
    console.log(code);

    const { saveToFile } = await inquirer.prompt([
      {
        type: "confirm",
        name: "saveToFile",
        message: "💾 Do you want to save this script to a file?",
        default: true,
      },
    ]);

    if (saveToFile) {
      const { filename } = await inquirer.prompt([
        {
          type: "input",
          name: "filename",
          message: "Enter filename (e.g., my-strategy.ts):",
          default: "generatedStrategy.ts",
        },
      ]);

      const outputDir = path.join(__dirname, "../../examples/generated-scripts");
      await fs.promises.mkdir(outputDir, { recursive: true });
      const outputPath = path.join(outputDir, filename);

      try {
        await fs.promises.writeFile(outputPath, code, "utf-8");
        console.log(`\n✅ Strategy saved to: ${outputPath}`);
      } catch (e) {
        console.error("❌ Failed to save file:", e);
      }
    }
  }

  if (action === "Run built-in RSI/EMA strategy") {
    const { symbol, timeframe } = await inquirer.prompt([
      {
        type: "input",
        name: "symbol",
        message: "Enter trading pair (e.g., BTC/USDT):",
        default: "BTC/USDT",
      },
      {
        type: "input",
        name: "timeframe",
        message: "Enter timeframe (e.g., 1m, 5m, 1h):",
        default: "1h",
      },
    ]);

    const exchange = new MockExchange();
    await runRSIStrategy(exchange, symbol, timeframe);
  }
}

main().catch((err) => {
  console.error("❌ Unexpected error:", err);
});
