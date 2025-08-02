import { ParsedStrategy } from "./strategyParser";

export function generateScript({ indicators, conditions, action }: ParsedStrategy): string {
  return `
// Auto-generated trading script
import {
  getTokenPrice,
  getMarketCap,
  getTokenAge,
  getHolderDistribution,
  checkSocialPresence,
  buyToken,
  sellToken
} from "../trading/solana";

// Replace with actual token URL
const url = "pump.fun/your-token-here";

async function runStrategy() {
  // Indicators (called if needed)
  ${[...new Set(indicators)].map(fn => `await ${fn}(url);`).join("\n  ")}

  // Entry Conditions
  if (
    ${conditions.join(" &&\n    ")}
  ) {
    await ${action};
  } else {
    console.log("Conditions not met.");
  }
}

runStrategy().catch(console.error);
`;
}
