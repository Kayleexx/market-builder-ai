export interface HolderDistribution {
  creator: number;
  top10: number;
}

export interface SocialPresence {
  twitter: boolean;
  telegram: boolean;
  website: boolean;
}

export interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Order {
  type: "BUY" | "SELL";
  price: number;
  timestamp: number;
}

export interface Exchange {
  getSymbol: (symbol: string) => {
    subscribeCandles: (timeframe: string) => Promise<{
      on: (event: "candle", callback: (candle: Candle) => void) => void;
    }>;
  };
}
