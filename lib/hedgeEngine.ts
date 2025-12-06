type PreviewInput = {
  currentPrice: number
  baselinePrice: number
  hedgePct: number // percent of position to hedge
}

export function evaluateHedgeTrigger(currentPrice: number, baselinePrice: number, thresholdPercent: number) {
  if (baselinePrice <= 0) return false
  const dropPct = ((baselinePrice - currentPrice) / baselinePrice) * 100
  return dropPct >= thresholdPercent
}

export function computeHedgeAmount(positionAmount: number, hedgePct: number) {
  return (positionAmount * hedgePct) / 100
}

export function simulateHedgePreview(input: PreviewInput) {
  // Simplified: assume 0.5% fee + 0.5% slippage for estimate
  const feeRate = 0.005
  const slippageRate = 0.005
  const toHedge = computeHedgeAmount(1 /* assume 1 BTC position for demo */, input.hedgePct)
  const usdReceived = toHedge * input.currentPrice * (1 - feeRate - slippageRate)
  const estimatedFees = toHedge * input.currentPrice * (feeRate + slippageRate)
  return { estimatedReceived: usdReceived, estimatedFees }
}

export default {};
