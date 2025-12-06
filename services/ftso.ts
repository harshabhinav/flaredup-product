// Minimal FTSO service shim.
// In production, replace with real FTSO RPC / SDK integration and feed subscription.

type Subscriber = { unsubscribe: () => void }

let priceStore: Record<string, number> = {
  BTC: 60000,
  ETH: 3500,
  USDC: 1,
  USDT: 1,
  DAI: 1,
}

export async function fetchLatestPrice(symbol: string): Promise<number> {
  // TODO: implement FTSO RPC call
  return priceStore[symbol] ?? 0
}

export function subscribePrice(symbol: string, cb: (price: number) => void): Subscriber {
  // Demo: simulate updates every 3s
  const id = setInterval(() => {
    // small random walk
    const base = priceStore[symbol] ?? 100
    const change = base * (Math.random() - 0.5) * 0.002
    priceStore[symbol] = Math.max(0.0001, base + change)
    cb(priceStore[symbol])
  }, 3000)

  return { unsubscribe: () => clearInterval(id) }
}

export function setMockPrice(symbol: string, price: number) {
  priceStore[symbol] = price
}
