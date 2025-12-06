import Head from 'next/head'
import Header from '../components/Header'
import HedgingAssistant from '../components/HedgingAssistant'
import PriceTicker from '../components/PriceTicker'

export default function TradePage() {
  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white">
      <Head>
        <title>FlareTrade - Trade</title>
      </Head>

      <Header />

      {/* Main Trading Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Panel 1: Charts (Center-Left, Largest) */}
        <div className="flex-1 flex flex-col border-r border-slate-700 p-4">
          <h2 className="text-sm font-bold mb-2">BTC/USD Chart</h2>
          <div className="flex-1 bg-slate-800 rounded border border-slate-700 flex items-center justify-center">
            <p className="text-slate-400">Charts integration (TradingView/ApexCharts) coming soon...</p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 flex flex-col border-l border-slate-700">
          {/* Panel 2: Price Ticker (Top) */}
          <div className="border-b border-slate-700 p-4">
            <PriceTicker />
          </div>

          {/* Panel 3: Orderbook & Trades (Middle) */}
          <div className="flex-1 overflow-y-auto border-b border-slate-700 p-4">
            <h3 className="text-sm font-bold mb-2">Orderbook & Trades</h3>
            <div className="bg-slate-800 rounded p-3 text-xs text-slate-400 text-center">
              DEX liquidity & recent trades coming soon...
            </div>
          </div>

          {/* Panel 4: Order Entry & Hedging (Bottom) */}
          <div className="overflow-y-auto p-4">
            <HedgingAssistant />
          </div>
        </div>
      </div>

      {/* Panel 5: Positions & History (Bottom) */}
      <div className="h-24 border-t border-slate-700 bg-slate-800 p-4 overflow-x-auto">
        <div className="text-sm">
          <div className="font-bold mb-1">Positions | Order History</div>
          <div className="text-xs text-slate-400">Your open positions and order history will appear here...</div>
        </div>
      </div>
    </div>
  )
}
