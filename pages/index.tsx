import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/Header'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Head>
        <title>FlareTrade — MetaTrader-Like Hedging Platform on Flare</title>
        <meta
          name="description"
          content="FlareTrade: Desktop-grade trading UI with FTSO price feeds and Smart Account hedging on Flare Network"
        />
      </Head>

      <Header />

      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-white text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">FlareTrade</h1>
          <p className="text-2xl text-slate-300 mb-6">
            MetaTrader-like trading UI powered by Flare FTSO + Smart Accounts
          </p>
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            Reduce BTC downside exposure automatically. Hedge into stablecoins when prices drop.
            Atomic transaction bundling. No intermediaries.
          </p>

          <div className="flex gap-4 justify-center mb-12">
            <Link href="/trade" className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-lg font-bold text-lg">
              Launch Trading Terminal
            </Link>
            <Link href="/connect" className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-bold text-lg border border-slate-500">
              Setup Smart Account
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-3">Desktop Trading UI</h3>
            <p className="text-slate-400">
              MetaTrader-5 style layout with resizable panels: charts, orderbook, positions, and real-time FTSO prices.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-3">Smart Hedging</h3>
            <p className="text-slate-400">
              Automatically hedge BTC drawdowns by converting to USDC/USDT/DAI. Preserve value without intermediaries.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-3">On-Chain Execution</h3>
            <p className="text-slate-400">
              Flare Smart Accounts + FTSO oracles + atomic bundling. Full audit trail with on-chain tx hashes.
            </p>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-white mb-12">
          <h2 className="text-2xl font-bold mb-6">Architecture</h2>
          <div className="space-y-4 text-sm text-slate-300">
            <div>
              <span className="font-bold text-sky-400">Frontend:</span> Next.js (App Router), TypeScript, Tailwind CSS
            </div>
            <div>
              <span className="font-bold text-sky-400">Backend:</span> Next.js API Routes, Hedging Rule Engine, FTSO Monitor
            </div>
            <div>
              <span className="font-bold text-sky-400">Wallet:</span> wagmi + EIP-1193 (Metamask/Bifrost)
            </div>
            <div>
              <span className="font-bold text-sky-400">On-Chain:</span> Flare Smart Accounts (ERC-4337), FTSO V2, DEX Liquidity
            </div>
            <div>
              <span className="font-bold text-sky-400">Real-time:</span> SSE / WebSockets for price tickers and hedging notifications
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
          <ol className="list-decimal list-inside space-y-3 text-slate-300">
            <li>
              <Link href="/connect" className="text-sky-400 hover:underline">
                Connect your wallet
              </Link>
              {' '}and set up a Flare Smart Account
            </li>
            <li>
              Go to the{' '}
              <Link href="/trade" className="text-sky-400 hover:underline">
                Trading Terminal
              </Link>
              {' '}to see live FTSO prices and configure hedging
            </li>
            <li>Create a hedging rule: set trigger %, hedge amount, and stablecoin preferences</li>
            <li>Preview the hedge (see estimated output, fees, and P&L impact)</li>
            <li>Enable auto-execute or manually approve each hedge transaction</li>
            <li>Monitor positions and audit trail in real-time</li>
          </ol>
        </div>
      </main>
    </div>
  )
}
