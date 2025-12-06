import React, { useEffect, useState } from 'react'
import { fetchLatestPrice, subscribePrice } from '../services/ftso'

export default function PriceFeed({ symbol = 'BTC' }: { symbol?: string }) {
  const [price, setPrice] = useState<number | null>(null)

  useEffect(() => {
    let mounted = true
    fetchLatestPrice(symbol).then(p => { if (mounted) setPrice(p) })
    const sub = subscribePrice(symbol, p => setPrice(p))
    return () => { mounted = false; sub?.unsubscribe?.() }
  }, [symbol])

  return (
    <div className="flex items-center gap-4">
      <div className="text-2xl font-semibold">{symbol}</div>
      <div className="text-2xl">{price ? `$${price.toLocaleString()}` : 'Loading...'}</div>
    </div>
  )
}
