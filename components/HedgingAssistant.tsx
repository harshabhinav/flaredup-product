import React, { useState } from 'react'
import { evaluateHedgeTrigger, calculateHedgeAmount, estimateSwapOutput } from '../lib/hedgingEngine'

export default function HedgingAssistant() {
  const [asset, setAsset] = useState('BTC')
  const [triggerPercent, setTriggerPercent] = useState(8)
  const [timeWindow, setTimeWindow] = useState(24)
  const [hedgePercent, setHedgePercent] = useState(30)
  const [hedgeInto, setHedgeInto] = useState<string[]>(['USDC'])
  const [maxSlippage, setMaxSlippage] = useState(0.5)
  const [autoExecute, setAutoExecute] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [previewData, setPreviewData] = useState<any>(null)

  const handleToggleHedgeAsset = (asset: string) => {
    if (hedgeInto.includes(asset)) {
      setHedgeInto(hedgeInto.filter(a => a !== asset))
    } else {
      setHedgeInto([...hedgeInto, asset])
    }
  }

  const handlePreview = () => {
    // Simulate preview with mock data
    const currentPrice = 55000 // Mock: BTC down 8.3%
    const baselinePrice = 60000
    const triggered = evaluateHedgeTrigger(currentPrice, baselinePrice, triggerPercent)
    const hedgeAmount = calculateHedgeAmount(1, hedgePercent) // Assume 1 BTC position
    const swapEstimate = estimateSwapOutput(
      hedgeAmount,
      currentPrice,
      1, // USDC price
      maxSlippage,
      0.3 // 0.3% DEX fee
    )

    setPreviewData({
      triggered,
      currentPrice,
      baselinePrice,
      btcAmount: hedgeAmount,
      estimatedUsdc: swapEstimate.output,
      fees: swapEstimate.fees,
      slippage: swapEstimate.effectiveSlippage,
    })
    setShowPreview(true)
  }

  const handleExecute = async () => {
    if (!previewData) return

    try {
      // TODO: Call Smart Account to execute swap
      console.log('Executing hedge:', { asset, hedgePercent, hedgeInto })
      alert(`Hedge execution submitted! (Demo - tx hash would appear in audit trail)`)
      setShowPreview(false)
    } catch (err) {
      console.error('Error executing hedge:', err)
    }
  }

  return (
    <div className="bg-slate-800 text-white p-4 rounded">
      <h3 className="text-sm font-bold mb-4">Hedging Assistant</h3>

      <div className="space-y-3 text-xs">
        {/* Asset Selection */}
        <div>
          <label className="block text-slate-300 mb-1">Asset</label>
          <select
            value={asset}
            onChange={e => setAsset(e.target.value)}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white"
          >
            <option>BTC</option>
            <option>ETH</option>
          </select>
        </div>

        {/* Trigger */}
        <div>
          <label className="block text-slate-300 mb-1">Trigger Loss (%)</label>
          <input
            type="number"
            value={triggerPercent}
            onChange={e => setTriggerPercent(Number(e.target.value))}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white"
            placeholder="8"
          />
          <p className="text-slate-400 text-xs mt-1">Hedge if {asset} falls {triggerPercent}% in {timeWindow}h</p>
        </div>

        {/* Time Window */}
        <div>
          <label className="block text-slate-300 mb-1">Time Window (hours)</label>
          <input
            type="number"
            value={timeWindow}
            onChange={e => setTimeWindow(Number(e.target.value))}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white"
            placeholder="24"
          />
        </div>

        {/* Hedge Amount */}
        <div>
          <label className="block text-slate-300 mb-1">Hedge Amount (%)</label>
          <input
            type="number"
            value={hedgePercent}
            onChange={e => setHedgePercent(Number(e.target.value))}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white"
            placeholder="30"
          />
          <p className="text-slate-400 text-xs mt-1">Convert {hedgePercent}% of {asset} to stablecoin</p>
        </div>

        {/* Hedge Into */}
        <div>
          <label className="block text-slate-300 mb-1">Hedge Into</label>
          <div className="space-y-1">
            {['USDC', 'USDT', 'DAI', 'XRP'].map(opt => (
              <label key={opt} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hedgeInto.includes(opt)}
                  onChange={() => handleToggleHedgeAsset(opt)}
                  className="w-4 h-4"
                />
                <span>{opt}</span>
                {opt === 'XRP' && <span className="text-yellow-400 text-xs">(Volatile - Use Caution)</span>}
              </label>
            ))}
          </div>
        </div>

        {/* Max Slippage */}
        <div>
          <label className="block text-slate-300 mb-1">Max Slippage (%)</label>
          <input
            type="number"
            step="0.1"
            value={maxSlippage}
            onChange={e => setMaxSlippage(Number(e.target.value))}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white"
            placeholder="0.5"
          />
        </div>

        {/* Auto-Execute */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={autoExecute}
            onChange={e => setAutoExecute(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-slate-300">Auto-Execute when triggered</span>
        </label>

        {/* Buttons */}
        <div className="flex gap-2 pt-3">
          <button
            onClick={handlePreview}
            className="flex-1 bg-sky-600 hover:bg-sky-700 px-3 py-2 rounded text-xs font-semibold"
          >
            Preview
          </button>
          <button
            onClick={() => alert('Rule saved! (Demo)')}
            className="flex-1 bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded text-xs font-semibold"
          >
            Save Rule
          </button>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && previewData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-600 rounded p-6 w-96 space-y-4 text-white">
            <h3 className="text-lg font-bold">Hedge Preview</h3>

            <div className="bg-slate-700 p-3 rounded space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Rule Triggered:</span>
                <span className={previewData.triggered ? 'text-green-400' : 'text-red-400'}>
                  {previewData.triggered ? 'YES ✓' : 'NO'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Current {asset} Price:</span>
                <span>${previewData.currentPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Baseline Price:</span>
                <span>${previewData.baselinePrice.toLocaleString()}</span>
              </div>
              <hr className="border-slate-600" />
              <div className="flex justify-between">
                <span>Amount to Convert:</span>
                <span>{previewData.btcAmount.toFixed(4)} {asset}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated to Receive:</span>
                <span className="text-green-400">${previewData.estimatedUsdc.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-yellow-400">
                <span>Est. Fees & Slippage:</span>
                <span>${previewData.fees.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleExecute}
                className="flex-1 bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm font-semibold"
              >
                Execute Hedge
              </button>
              <button
                onClick={() => setShowPreview(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded text-sm font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
