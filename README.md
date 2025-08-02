# Market Builder AI (MVP)

> Turn natural language trading strategies into executable scripts.

## 🚀 Features

- Accepts user-written trading strategy (e.g., "Buy if RSI < 30").
- Parses strategy using OpenAI or Claude.
- Generates TypeScript scripts using mocked Solana functions.
- Optionally saves scripts to file.
- Includes a built-in RSI/EMA strategy runner for testing.

## 🛠 Setup

1. Clone repo:
   ```bash
   git clone https://github.com/Kayleexx/market-builder-ai
   cd market-builder-ai
````

2. Install deps:

   ```bash
   npm install
   ```

3. Add your `.env`:

   ```env
   OPENAI_API_KEY=your_key
   ```

4. Run CLI:

   ```bash
   npx tsx src/cli/index.ts
   ```

## 🧠 Example Strategy Input

```
Buy when RSI is below 30 and EMA-9 crosses above EMA-21
```

### ➡️ Output Script

```ts
if (getRSI(url) < 30 && getEMA(url, 9) > getEMA(url, 21)) {
  buyToken(url);
}
```

## 🧪 Built-in Strategy

Choose “Run built-in RSI/EMA strategy” and provide:

* Pair: `BTC/USDT`
* Timeframe: `1h`

## 📁 Folder Structure

```
src/
├── agent/               # AI parsing + script generation
├── cli/                 # Inquirer-based CLI
├── trading/             # Mock Solana trading functions
├── examples/            # Generated scripts
```


