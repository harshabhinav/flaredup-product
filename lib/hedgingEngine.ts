// Hedging rule evaluation logic
export interface HedgeRule {
  id: string
  userId: string
  asset: 'BTC' | 'ETH'
  triggerPercent: number // e.g., 8 for "8% loss"
  timeWindowHours: number // e.g., 24 for "in 24 hours"
  hedgePercent: number // e.g., 30 for "hedge 30% of position"
  hedgeInto: string[] // e.g., ['USDC', 'USDT']
  autoExecute: boolean
  maxSlippage: number // e.g., 0.5 for 0.5% max slippage
  active: boolean
  createdAt: number
}

export interface PriceHistory {
  symbol: string
  prices: Array<{ price: number; timestamp: number }>
}

/**
 * Evaluate if a hedge rule should be triggered based on current and historical prices
 */
export function evaluateHedgeTrigger(
  currentPrice: number,
  baselinePrice: number,
  triggerPercent: number,
): boolean {
  if (baselinePrice <= 0) return false
  const dropPct = ((baselinePrice - currentPrice) / baselinePrice) * 100
  return dropPct >= triggerPercent
}

/**
 * Calculate the amount to hedge (in tokens)
 */
export function calculateHedgeAmount(
  btcPosition: number,
  hedgePercent: number,
): number {
  return (btcPosition * hedgePercent) / 100
}

/**
 * Estimate the output of a swap with slippage
 */
export function estimateSwapOutput(
  inputAmount: number,
  inputPrice: number, // price of input asset
  outputPrice: number, // price of output asset
  slippagePercent: number,
  feePercent: number,
): { output: number; fees: number; effectiveSlippage: number } {
  const inputValue = inputAmount * inputPrice
  const outputBeforeFees = inputValue / outputPrice
  const totalFeeRate = (feePercent + slippagePercent) / 100
  const fees = outputBeforeFees * totalFeeRate
  const output = outputBeforeFees - fees

  return {
    output,
    fees,
    effectiveSlippage: slippagePercent,
  }
}

/**
 * Validate a hedge rule against safety constraints
 */
export function validateHedgeRule(rule: HedgeRule): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (rule.triggerPercent < 0 || rule.triggerPercent > 100) {
    errors.push('Trigger percent must be between 0 and 100')
  }

  if (rule.hedgePercent < 0 || rule.hedgePercent > 100) {
    errors.push('Hedge percent must be between 0 and 100')
  }

  if (rule.maxSlippage < 0 || rule.maxSlippage > 10) {
    errors.push('Max slippage must be between 0 and 10%')
  }

  if (rule.hedgeInto.length === 0) {
    errors.push('Must select at least one hedge asset')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

export default {}
