import React, { useContext, useState } from 'react'
import { Web3Context } from './Web3Provider'

export default function ConnectWalletButton() {
  const { address, isConnected } = useContext(Web3Context)
  const [showMenu, setShowMenu] = useState(false)

  const handleConnect = async () => {
    try {
      // TODO: Implement ethers.js wallet connection
      alert('Wallet connection coming soon!')
    } catch (err) {
      console.error('Error connecting wallet:', err)
    }
  }

  if (isConnected && address) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="bg-sky-600 text-white px-4 py-2 rounded text-sm font-semibold"
        >
          {address.slice(0, 6)}...{address.slice(-4)}
        </button>
        {showMenu && (
          <div className="absolute top-full right-0 mt-2 bg-white border rounded shadow-lg p-2 z-50">
            <button
              onClick={() => {
                setShowMenu(false)
                alert('Disconnected')
              }}
              className="block w-full text-left px-4 py-2 hover:bg-slate-100 text-sm"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <button
      onClick={handleConnect}
      className="bg-sky-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-sky-700"
    >
      Connect Wallet
    </button>
  )
}
