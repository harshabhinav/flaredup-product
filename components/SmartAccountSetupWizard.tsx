import React, { useContext, useState } from 'react'
import { Web3Context } from './Web3Provider'

interface SmartAccountSetupWizardProps {
  onComplete?: (smartAccountAddress: string) => void
}

export default function SmartAccountSetupWizard({ onComplete }: SmartAccountSetupWizardProps) {
  const { address, isConnected } = useContext(Web3Context)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [smartAccountAddress, setSmartAccountAddress] = useState<string>('')
  const [loading, setLoading] = useState(false)

  if (!isConnected) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
        <p className="text-sm text-yellow-800">Please connect your wallet first.</p>
      </div>
    )
  }

  const handleCreateSmartAccount = async () => {
    setLoading(true)
    try {
      // TODO: Call API to create Smart Account
      // For now, simulate with a derived address
      const mockAddress = `0x${Math.random().toString(16).slice(2).padStart(40, '0')}`
      setSmartAccountAddress(mockAddress)
      setStep(2)
    } catch (err) {
      console.error('Error creating Smart Account:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 bg-white border rounded shadow-lg">
      <h2 className="text-xl font-bold mb-4">Smart Account Setup</h2>

      {step === 1 && (
        <div>
          <p className="text-sm text-slate-600 mb-4">
            Step 1: Connect your EOA wallet (already done: <code className="bg-slate-100 p-1 rounded">{address?.slice(0, 10)}...</code>)
          </p>
          <button
            onClick={() => setStep(2)}
            className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
          >
            Next: Create Smart Account
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="text-sm text-slate-600 mb-4">
            Step 2: Create or link your Flare Smart Account for atomic hedging.
          </p>
          <button
            onClick={handleCreateSmartAccount}
            disabled={loading}
            className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Smart Account'}
          </button>
        </div>
      )}

      {step === 3 && smartAccountAddress && (
        <div>
          <p className="text-sm text-slate-600 mb-4">
            ✅ Smart Account created successfully!
          </p>
          <div className="bg-slate-50 p-4 rounded border mb-4">
            <p className="text-xs text-slate-500">Smart Account Address:</p>
            <code className="text-sm break-all font-mono">{smartAccountAddress}</code>
          </div>
          <button
            onClick={() => {
              onComplete?.(smartAccountAddress)
              setStep(1)
              setSmartAccountAddress('')
            }}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Continue to Dashboard
          </button>
        </div>
      )}
    </div>
  )
}
