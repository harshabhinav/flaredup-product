import { NextRequest, NextResponse } from 'next/server'
import { Contract, JsonRpcProvider } from 'ethers'

const FLARE_RPC = 'https://coston-api.flare.network/ext/bc/C/rpc'
const FTSO_V2_CONSUMER = '0x3d893C53D9e8056B3AF63Cb9B655d42b2919a248'

// ABI for FTSO V2 Consumer (simplified)
const FTSO_ABI = [
  'function getCurrentPrice(bytes21 feedId) external view returns (uint256 price, uint64 timestamp)',
  'function getCurrentPriceWithConfidence(bytes21 feedId) external view returns (uint256 price, uint256 confidenceInterval, uint64 timestamp)',
]

// Feed IDs (example for Coston testnet)
const FEED_IDS: Record<string, string> = {
  'BTC/USD': '0x014254432f55534400000000000000000000000000', // Example
  'ETH/USD': '0x01455448322f555344000000000000000000000000', // Example
  'FLR/USD': '0x0146435920555534200000000000000000000000', // Example
}

interface PriceData {
  symbol: string
  price: number
  confidence: number
  timestamp: number
  reliable: boolean
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const symbol = searchParams.get('symbol') || 'BTC/USD'

    const provider = new JsonRpcProvider(FLARE_RPC)
    const ftsoConsumer = new Contract(FTSO_V2_CONSUMER, FTSO_ABI, provider)

    const feedId = FEED_IDS[symbol]
    if (!feedId) {
      return NextResponse.json({ error: `Unsupported symbol: ${symbol}` }, { status: 400 })
    }

    // Fetch price with confidence
    const [price, confidence, timestamp] = await ftsoConsumer.getCurrentPriceWithConfidence(feedId)

    // Convert from contract units (typically 1e18) to human readable
    const priceInUsd = Number(price) / 1e8 // Adjust decimals as needed
    const confidenceValue = Number(confidence) / 1e8

    // Determine reliability: confidence interval < 1% is good
    const reliable = confidenceValue < priceInUsd * 0.01

    const data: PriceData = {
      symbol,
      price: priceInUsd,
      confidence: confidenceValue,
      timestamp: Number(timestamp),
      reliable,
    }

    // TODO: Store in database for historical analysis
    return NextResponse.json(data)
  } catch (error) {
    console.error('FTSO fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch FTSO price' }, { status: 500 })
  }
}
