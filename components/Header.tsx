import React from 'react'
import Link from 'next/link'
import ConnectWalletButton from './ConnectWalletButton'
import PriceFeed from './PriceFeed'

export default function Header() {
  return (
    <header className="bg-slate-800 text-white border-b border-slate-700">
      <div className="container flex items-center justify-between p-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-2xl font-bold">FlareTrade</Link>
          <div className="flex gap-4 text-sm">
            <Link href="/trade" className="hover:text-sky-400">Trade</Link>
            <Link href="/dashboard" className="hover:text-sky-400">Dashboard</Link>
            <Link href="/connect" className="hover:text-sky-400">Smart Account</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-32">
            <PriceFeed symbol="BTC" />
          </div>
          <ConnectWalletButton />
        </div>
      </div>
    </header>
  )
}
