export async function runStrategy({ symbol, timeframe }: { symbol: string, timeframe: string }) {
  console.log(`📈 Running strategy on ${symbol} every ${timeframe}`);

  // Fake loop to simulate hourly buys
  for (let i = 1; i <= 3; i++) {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate time delay
    const fakePrice = 100 + Math.random() * 10;

    console.log(`✅ Hour ${i}: Buy $10 of ${symbol} at price $${fakePrice.toFixed(2)}`);
  }

  console.log("🏁 Strategy completed.");
}
