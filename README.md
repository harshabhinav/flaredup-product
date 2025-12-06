# FlareTrade: MetaTrader-Like Hedging Platform on Flare

FlareTrade is a comprehensive desktop-grade trading UI built with **Next.js + Tailwind CSS** that integrates Flare's **FTSO price oracles** and **Smart Accounts** to provide automated, on-chain hedging workflows.

## Overview

**Problem:** BTC holders exposed to downside risk want to reduce losses without trusted intermediaries.

**Solution:** FlareTrade enables users to:
1. Monitor real-time BTC/USD prices via **FTSO oracles**
2. Define hedging rules (e.g., "If BTC drops 8% in 24h, convert 30% to USDC")
3. Preview hedges with estimated slippage, fees, and P&L impact
4. Execute atomically via **Flare Smart Accounts** (ERC-4337) with optional paymaster (gas abstraction)
5. Maintain a complete audit trail with on-chain transaction hashes

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 13, TypeScript, Tailwind CSS | Desktop-grade UI with real-time data |
| **Backend** | Next.js API Routes, Node.js | Hedging engine, FTSO monitoring, transaction orchestration |
| **Wallet** | wagmi, ethers.js, Viem | EOA connection and Smart Account integration |
| **On-Chain** | Flare FTSO V2, ERC-4337 Smart Accounts, DEX routers | Price feeds, atomic bundling, swaps |
| **Database** | PostgreSQL / Firebase (optional) | User configs, hedging rules, audit logs |
| **Real-Time** | SSE / WebSockets (optional) | Price tickers, hedging notifications |

## Project Structure

```
/pages
  /api
    ftso-monitor.ts     # FTSO price feed API route
    hedge-engine.ts     # (Planned) Hedging rule evaluation
    execute-hedge.ts    # (Planned) Smart Account transaction executor
  /connect.tsx          # Smart Account setup wizard
  /dashboard.tsx        # Portfolio summary, P&L, activity
  /trade.tsx            # Main trading terminal (panels)
  _app.tsx              # App wrapper with Web3Provider
  index.tsx             # Homepage

/components
  Header.tsx
  ConnectWalletButton.tsx
  Web3Provider.tsx
  SmartAccountSetupWizard.tsx
  PriceTicker.tsx
  HedgingAssistant.tsx

/lib
  wagmi-config.ts       # wagmi configuration for Flare testnet
  hedgingEngine.ts      # Core hedging logic (rules, validation, estimation)

/styles
  globals.css           # Tailwind + global styles

/services
  ftso.ts              # (Legacy) Mock FTSO service
  smartAccount.ts      # (Legacy) Mock Smart Account service

/tests
  hedgeEngine.test.ts   # Unit tests for hedging logic
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn
- A Flare-compatible wallet (e.g., Metamask with Flare Coston testnet added)

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run Tests

```bash
npm run test
```

### Build for Production

```bash
npm run build
npm run start
```

## Key Features (Phase 1-5 Roadmap)

### Phase 1: Foundation ✅
- [x] Next.js scaffold with Tailwind CSS and TypeScript
- [x] Wallet connection via wagmi to Flare Coston testnet
- [x] Smart Account setup wizard (UI placeholder)
- [x] Desktop trading layout (5-panel resizable design)

### Phase 2: FTSO Integration 🔄
- [ ] FTSO V2 price monitoring service (`/api/ftso-monitor`)
- [ ] Real-time price ticker with confidence validation
- [ ] Price history storage in database
- [ ] SSE / WebSocket integration for live updates

### Phase 3: Smart Account & DEX
- [ ] Smart Account transaction bundling (approve + swap)
- [ ] DEX liquidity check and slippage estimation
- [ ] Paymaster integration for optional gas abstraction
- [ ] Manual atomic swap execution via Smart Account

### Phase 4: Hedging Assistant
- [ ] Rule configuration UI with full form validation
- [ ] Hedging preview modal with accurate P&L projections
- [ ] Rule persistence in database
- [ ] Hedging audit trail with transaction hashes

### Phase 5: Auto-Execute & Refinement
- [ ] Background hedging rule monitor (scheduled or event-driven)
- [ ] Auto-execute hedges when rules trigger
- [ ] Circuit breaker (halt auto-execute on low FTSO confidence)
- [ ] Portfolio metrics and analytics dashboard

## Configuration

### Flare Testnet (Coston)

The application is configured to connect to **Flare Coston testnet** by default.

**Network Details:**
- Chain ID: 16
- RPC: `https://coston-api.flare.network/ext/bc/C/rpc`
- Explorer: `https://coston-explorer.flare.network`

To switch to a different network, edit `/lib/wagmi-config.ts` and update the `FLARE_TESTNET` config.

### Environment Variables (Optional)

Create a `.env.local` file if needed:

```
NEXT_PUBLIC_FTSO_V2_ADDRESS=0x3d893C53D9e8056B3AF63Cb9B655d42b2919a248
NEXT_PUBLIC_DEX_ROUTER=0x...
DATABASE_URL=postgresql://...
```

## API Reference

### `/api/ftso-monitor?symbol=BTC/USD`

**GET** - Fetch the latest price and confidence interval for a symbol.

**Response:**
```json
{
  "symbol": "BTC/USD",
  "price": 59500.50,
  "confidence": 150.25,
  "timestamp": 1701945600,
  "reliable": true
}
```

**Query Parameters:**
- `symbol`: The asset pair (e.g., `BTC/USD`, `ETH/USD`, `FLR/USD`)

## Hedging Logic

### Hedging Flow

1. **User defines a rule:**
   - Asset: BTC
   - Trigger: 8% loss in 24h
   - Hedge: 30% of position
   - Into: USDC, USDT
   - Max Slippage: 0.5%
   - Auto-Execute: Yes/No

2. **Server monitors FTSO:**
   - Fetches BTC price every 5 seconds (configurable)
   - Validates confidence interval (must be < 1% of price)
   - Calculates 24h loss percentage

3. **If trigger met:**
   - Fetch DEX liquidity and estimate slippage
   - Calculate exact amount to convert and expected output
   - Create Smart Account `UserOperation` with bundled approve + swap
   - (If auto-execute) Submit to Flare bundler
   - (Else) Show preview modal for user approval

4. **Post-execution:**
   - Log transaction hash and status to audit trail
   - Update portfolio balance and P&L
   - Emit event for UI notification

### Example Hedge Rule

```typescript
const rule: HedgeRule = {
  id: 'rule-001',
  userId: 'user-123',
  asset: 'BTC',
  triggerPercent: 8,          // Trigger if BTC drops 8%
  timeWindowHours: 24,         // ...within 24 hours
  hedgePercent: 30,            // Convert 30% of BTC position
  hedgeInto: ['USDC', 'USDT'], // Into these stablecoins
  autoExecute: true,           // Execute without user approval
  maxSlippage: 0.5,            // Max 0.5% slippage
  active: true,
  createdAt: Date.now(),
}
```

## Smart Account Integration

FlareTrade uses **Flare Smart Accounts (ERC-4337)** to:
- **Batch transactions:** approve(DEX, amount) + swap(...) in one atomic bundle
- **Abstract gas:** Optional paymaster covers transaction fees
- **Non-custodial:** Users retain full control; no intermediary holds keys

### Example Transaction

```typescript
// Pseudocode: executed by Smart Account
const userOp = {
  sender: smartAccountAddress,
  callData: smartAccount.executeBatch([
    {
      target: WBTC_TOKEN,
      callData: WBTC.approve(DEX_ROUTER, btcAmount),
    },
    {
      target: DEX_ROUTER,
      callData: DEX_ROUTER.swapExactTokensForTokens(
        btcAmount,
        minUsdcOut, // Slippage protection
        [WBTC, USDC],
        smartAccountAddress,
        deadline
      ),
    },
  ]),
  paymasterAndData: paymaster?.encode(...) || '0x', // Optional
}

// Submit to Flare bundler
const txHash = await bundler.submitUserOperation(userOp)
```

## Safety Features

1. **Confidence Interval Validation:** Only execute if FTSO confidence < 1% of price
2. **Max Slippage Check:** Abort if estimated slippage exceeds user-defined limit
3. **Position Limits:** Prevent hedging > 100% of position
4. **Circuit Breaker:** Disable auto-execute if market conditions are extreme
5. **Audit Trail:** Every transaction recorded on-chain with hash

## Testing

Run the test suite:

```bash
npm run test
```

Tests include:
- Hedging trigger detection (drawdown calculation)
- Hedge amount calculation
- Swap output estimation with slippage
- Rule validation

### Example Test

```typescript
it('should detect drawdown correctly', () => {
  const baseline = 60000
  const current = 54000 // 10% down
  expect(evaluateHedgeTrigger(current, baseline, 8)).toBe(true)
  expect(evaluateHedgeTrigger(current, baseline, 12)).toBe(false)
})
```

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Docker

```bash
docker build -t flaretrade .
docker run -p 3000:3000 flaretrade
```

### GitHub Pages / Static Export

Not recommended for a Next.js app with API routes. Use Vercel or a VPS instead.

## Troubleshooting

### Wallet won't connect
- Ensure Flare Coston testnet is added to your wallet
- Check that you're using a compatible wallet (Metamask, Bifrost, etc.)

### FTSO prices not updating
- Verify Coston RPC is reachable: `https://coston-api.flare.network/ext/bc/C/rpc`
- Check browser console for errors
- Ensure Smart Account wizard is completed

### Tests failing
- Run `npm install` to fetch latest dependencies
- Check Node.js version (should be 18+)
- Clear `.next` folder: `rm -rf .next && npm run test`

## Contributing

1. Clone the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — See LICENSE file for details.

## Resources

- [Flare Documentation](https://docs.flare.network)
- [FTSO Price Feeds](https://docs.flare.network/ftso)
- [ERC-4337 Smart Accounts](https://eips.ethereum.org/EIPS/eip-4337)
- [wagmi Documentation](https://wagmi.sh)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)

## Support

For issues, questions, or feature requests, please open an issue on GitHub or reach out to the maintainers.

---

**Built with ❤️ on Flare Network**

