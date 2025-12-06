import Head from 'next/head'
import Header from '../components/Header'
import SmartAccountSetupWizard from '../components/SmartAccountSetupWizard'

export default function ConnectPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Head>
        <title>FlareTrade - Smart Account Setup</title>
      </Head>

      <Header />

      <main className="container mx-auto p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Smart Account Setup</h1>
            <p className="text-slate-600">
              Connect your wallet and create a Flare Smart Account for secure, automated hedging.
            </p>
          </div>

          <SmartAccountSetupWizard />
        </div>
      </main>
    </div>
  )
}
