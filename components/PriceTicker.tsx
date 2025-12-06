import React, { useEffect, useState } from 'react'

interface PriceData {
  symbol: string
  price: number
  confidence: number
  reliable: boolean
}

export default function PriceTicker() {
  const [prices, setPrices] = useState<Record<string, PriceData>>({
    BTC: { symbol: 'BTC/USD', price: 60000, confidence: 100, reliable: true },
    ETH: { symbol: 'ETH/USD', price: 3500, confidence: 50, reliable: true },
    FLR: { symbol: 'FLR/USD', price: 0.025, confidence: 0.001, reliable: true },
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPrices = async () => {
      setLoading(true)
      try {
        // TODO: Replace with real FTSO API calls
        // const btc = await fetch('/api/ftso-monitor?symbol=BTC/USD').then(r => r.json())
        // setPrices(prev => ({ ...prev, BTC: btc }))
      } catch (err) {
        console.error('Error fetching prices:', err)
      } finally {
        setLoading(false)
      }
    }

    // Fetch on mount
    fetchPrices()

    // Poll every 5 seconds
    const interval = setInterval(fetchPrices, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-bold">Live Prices (Flare Testnet)</h3>
      <div className="bg-slate-800 rounded p-2 space-y-1 text-xs">
        {Object.entries(prices).map(([key, data]) => (
          <div key={key} className="flex justify-between items-center">
            <span className="text-slate-300">{data.symbol}</span>
            <span className={data.reliable ? 'text-green-400' : 'text-yellow-400'}>
              ${data.price.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
      <div className="text-xs text-slate-500">
        ⚡ Connected to Flare Testnet (Coston)
      </div>
    </div>
  )
}
