# Market Builder AI

> Turn natural language trading strategies into executable scripts.

## 🚀 Features

- **Natural Language Processing**: Accepts user-written trading strategies (e.g., "Buy if RSI < 30")
- **AI-Powered Parsing**: Uses OpenAI or Claude to parse and understand strategies
- **Code Generation**: Generates TypeScript scripts using mocked Solana functions
- **File Management**: Optionally saves generated scripts to file
- **Built-in Testing**: Includes RSI/EMA strategy runner for testing

## 🛠️ Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Kayleexx/market-builder-ai
cd market-builder-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_api_key_here
```

### 4. Run the CLI
```bash
npx tsx src/cli/index.ts
```

## 🧠 Usage Example

### Strategy Input
```
Buy when RSI is below 30 and EMA-9 crosses above EMA-21
```

### Generated Output Script
```typescript
if (getRSI(url) < 30 && getEMA(url, 9) > getEMA(url, 21)) {
  buyToken(url);
}
```

## 🧪 Built-in Strategy Testing

To test the built-in RSI/EMA strategy:

1. Choose "Run built-in RSI/EMA strategy" from the CLI menu
2. Provide the following parameters:
   - **Trading Pair**: `BTC/USDT`
   - **Timeframe**: `1h`

## 📁 Project Structure

```
src/
├── agent/               # AI parsing and script generation
├── cli/                 # Inquirer-based command line interface
├── trading/             # Mock Solana trading functions
└── examples/            # Generated strategy scripts
```

