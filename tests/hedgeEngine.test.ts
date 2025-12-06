import { describe, it, expect } from 'vitest'
import {
  evaluateHedgeTrigger,
  calculateHedgeAmount,
  estimateSwapOutput,
  validateHedgeRule,
} from '../lib/hedgingEngine'

describe('Hedging Engine', () => {
  describe('evaluateHedgeTrigger', () => {
    it('should detect drawdown correctly', () => {
      const baseline = 60000
      const current = 54000 // 10% down
      expect(evaluateHedgeTrigger(current, baseline, 8)).toBe(true)
      expect(evaluateHedgeTrigger(current, baseline, 12)).toBe(false)
    })

    it('should handle zero baseline', () => {
      expect(evaluateHedgeTrigger(50000, 0, 8)).toBe(false)
    })

    it('should detect exact threshold', () => {
      const baseline = 100
      const current = 92 // Exactly 8% down
      expect(evaluateHedgeTrigger(current, baseline, 8)).toBe(true)
    })
  })

  describe('calculateHedgeAmount', () => {
    it('should calculate hedge amount correctly', () => {
      const amount = calculateHedgeAmount(1, 30)
      expect(amount).toBeCloseTo(0.3, 5)
    })

    it('should handle 100% hedge', () => {
      const amount = calculateHedgeAmount(1, 100)
      expect(amount).toBeCloseTo(1, 5)
    })

    it('should handle 0% hedge', () => {
      const amount = calculateHedgeAmount(1, 0)
      expect(amount).toBeCloseTo(0, 5)
    })
  })

  describe('estimateSwapOutput', () => {
    it('should calculate output with slippage and fees', () => {
      const result = estimateSwapOutput(1, 60000, 1, 0.5, 0.3)
      expect(result.output).toBeGreaterThan(0)
      expect(result.fees).toBeGreaterThan(0)
      expect(result.output + result.fees).toBeLessThan(60000)
    })

    it('should handle high slippage', () => {
      const lowSlip = estimateSwapOutput(1, 60000, 1, 0.5, 0.3)
      const highSlip = estimateSwapOutput(1, 60000, 1, 5, 0.3)
      expect(highSlip.output).toBeLessThan(lowSlip.output)
    })
  })

  describe('validateHedgeRule', () => {
    it('should accept valid rule', () => {
      const rule = {
        id: '1',
        userId: 'user1',
        asset: 'BTC' as const,
        triggerPercent: 8,
        timeWindowHours: 24,
        hedgePercent: 30,
        hedgeInto: ['USDC'],
        autoExecute: false,
        maxSlippage: 0.5,
        active: true,
        createdAt: Date.now(),
      }
      const result = validateHedgeRule(rule)
      expect(result.valid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject invalid trigger percent', () => {
      const rule = {
        id: '1',
        userId: 'user1',
        asset: 'BTC' as const,
        triggerPercent: 150, // Invalid
        timeWindowHours: 24,
        hedgePercent: 30,
        hedgeInto: ['USDC'],
        autoExecute: false,
        maxSlippage: 0.5,
        active: true,
        createdAt: Date.now(),
      }
      const result = validateHedgeRule(rule)
      expect(result.valid).toBe(false)
      expect(result.errors.length).toBeGreaterThan(0)
    })

    it('should reject empty hedge assets', () => {
      const rule = {
        id: '1',
        userId: 'user1',
        asset: 'BTC' as const,
        triggerPercent: 8,
        timeWindowHours: 24,
        hedgePercent: 30,
        hedgeInto: [], // Empty
        autoExecute: false,
        maxSlippage: 0.5,
        active: true,
        createdAt: Date.now(),
      }
      const result = validateHedgeRule(rule)
      expect(result.valid).toBe(false)
    })
  })
})
