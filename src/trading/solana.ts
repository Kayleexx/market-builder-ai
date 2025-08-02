type TokenInfo = {
  price: number;
  marketCap: number;
  ageDays: number;
  holders: { address: string; percentage: number }[];
  socialLinks: { twitter?: string | undefined; instagram?: string | undefined };

};

const MOCK_TOKENS: Record<string, TokenInfo> = {
  "pump.fun/abcd": {
    price: 0.005,
    marketCap: 12000,
    ageDays: 4,
    holders: [
      { address: "creator_wallet", percentage: 15 },
      { address: "random_wallet", percentage: 10 },
    ],
    socialLinks: {
      twitter: "https://twitter.com/token_project",
      instagram: "https://instagram.com/token_project",
    },
  },
  "pump.fun/xyz": {
    price: 0.0003,
    marketCap: 5000,
    ageDays: 10,
    holders: [
      { address: "creator_wallet", percentage: 30 },
    ],
    socialLinks: {
      twitter: undefined,
      instagram: undefined,
    },
  },
};

// Get current token price
export function getTokenPrice(tokenUrl: string): number {
  return MOCK_TOKENS[tokenUrl]?.price ?? 0;
}

// Get market cap
export function getMarketCap(tokenUrl: string): number {
  return MOCK_TOKENS[tokenUrl]?.marketCap ?? 0;
}

// Get how many days since token launch
export function getTokenAge(tokenUrl: string): number {
  return MOCK_TOKENS[tokenUrl]?.ageDays ?? 999;
}

// Get how many wallets hold significant % of supply
export function getHolderDistribution(tokenUrl: string): { address: string; percentage: number }[] {
  return MOCK_TOKENS[tokenUrl]?.holders ?? [];
}

// Check if social presence exists
export function checkSocialPresence(tokenUrl: string): boolean {
  const links = MOCK_TOKENS[tokenUrl]?.socialLinks;
  return !!(links?.twitter || links?.instagram);
}
