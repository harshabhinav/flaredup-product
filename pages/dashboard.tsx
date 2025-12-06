import Head from 'next/head'
import Header from '../components/Header'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Head>
        <title>FlareTrade - Dashboard</title>
      </Head>

      <Header />

      <main className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-3 gap-6">
          {/* Portfolio Summary */}
          <div className="bg-white rounded shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Portfolio Balance</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Fiat Balance</span>
                <span className="font-semibold">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">BTC Holdings</span>
                <span className="font-semibold">0 BTC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Stablecoin Balance</span>
                <span className="font-semibold">$0.00</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Value</span>
                <span>$0.00</span>
              </div>
            </div>
          </div>

          {/* Unrealized P&L */}
          <div className="bg-white rounded shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Unrealized P&L</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">P&L (24h)</span>
                <span className="text-green-600 font-semibold">+$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">P&L %</span>
                <span className="text-green-600 font-semibold">0%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Current Drawdown</span>
                <span className="text-red-600 font-semibold">0%</span>
              </div>
            </div>
          </div>

          {/* Hedging Rules */}
          <div className="bg-white rounded shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Hedging Status</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Active Rules</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Auto-Execute</span>
                <span className="font-semibold">Disabled</span>
              </div>
              <div className="text-xs text-slate-500 mt-4 p-2 bg-slate-50 rounded">
                No hedging rules configured. Create one on the Smart Account page.
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white rounded shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="text-center text-slate-500 py-8">
            No recent transactions. Start trading or hedging to see activity here.
          </div>
        </div>
      </main>
    </div>
  )
}
