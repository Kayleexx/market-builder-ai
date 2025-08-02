import { Candle, Order } from "./types";
import { Exchange } from "./types";

// Simple placeholder RSI+EMA strategy
function rsiEmaStrategy(candles: Candle[]): Order[] {
  const last = candles[candles.length - 1];
  if (!last) return [];

  return [
    {
      type: Math.random() > 0.5 ? "BUY" : "SELL",
      price: last.close,
      timestamp: last.timestamp,
    },
  ];
}


export async function runRSIStrategy(
  exchange: Exchange,
  symbol: string,
  timeframe: string
): Promise<void> {
  const market = exchange.getSymbol(symbol);
  const candles: Candle[] = [];

  const subscription = await market.subscribeCandles(timeframe);
  let lastOrderTime = 0;

  subscription.on("candle", (candle: Candle) => {
    candles.push(candle);
    if (candles.length < 50) return;

    const orders: Order[] = rsiEmaStrategy(candles);
    const latestOrder = orders[orders.length - 1];
    if (!latestOrder) return;

    if (latestOrder.timestamp > lastOrderTime) {
      lastOrderTime = latestOrder.timestamp;
      if (latestOrder.type === "BUY") {
        console.log(`✅ Buy at ${latestOrder.price} [${new Date(latestOrder.timestamp).toLocaleTimeString()}]`);
      } else {
        console.log(`🔻 Sell at ${latestOrder.price} [${new Date(latestOrder.timestamp).toLocaleTimeString()}]`);
      }
    }
  });
}
