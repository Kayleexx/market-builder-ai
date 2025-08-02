import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export { runRSIStrategy } from "./runRSIStrategy";

async function runStrategyFromFile(strategyName: string) {
  try {
    const basePath = path.resolve(__dirname, `../../examples/generated-scripts`);
    const tsPath = path.join(basePath, `${strategyName}.ts`);
    const jsPath = path.join(basePath, `${strategyName}.js`);

    const finalPath = fs.existsSync(jsPath) ? jsPath : tsPath;

    if (!fs.existsSync(finalPath)) {
      throw new Error(`Strategy file not found at ${finalPath}`);
    }

    const { runStrategy } = await import(finalPath);
    await runStrategy({ symbol: "BTC-USDT", timeframe: "1h" });
  } catch (err) {
    console.error(`❌ Failed to run strategy "${strategyName}":`, err);
  }
}

// for testing purposes
// runStrategyFromFile("buyHourly");
