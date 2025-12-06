import React, { ReactNode, createContext, useState } from 'react'

interface Web3ContextType {
  address: string | null
  isConnected: boolean
}

export const Web3Context = createContext<Web3ContextType>({
  address: null,
  isConnected: false,
})

export function Web3Provider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  return (
    <Web3Context.Provider value={{ address, isConnected }}>
      {children}
    </Web3Context.Provider>
  )
}
