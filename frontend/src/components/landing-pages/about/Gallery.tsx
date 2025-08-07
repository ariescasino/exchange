import Image from "next/image"

import { Button } from "@/components/ui/button"

export default function Gallery() {
  return (
    <div className="flex flex-col items-center justify-between gap-10 px-6 py-12 sm:px-10 md:px-20 lg:flex-row lg:px-40">
      {/* Left Section - Image with Overlay */}
      <div className="relative w-full overflow-hidden rounded-2xl lg:w-1/2">
        <Image
          src="/images/landing-pages/about/crypto.png"
          alt="Deposit Crypto"
          width={600}
          height={500}
          className="rounded-2xl object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center bg-black/40 px-6 sm:px-10">
          <h3 className="max-w-xs text-lg font-medium text-white sm:text-xl md:text-2xl">
            Start Investing Now and Get 4% Additional Bonus on every swap!
          </h3>
          <Button className="mt-4 w-fit bg-blue-600 text-white hover:bg-blue-700">
            Deposit Crypto
          </Button>
        </div>
      </div>

      {/* Right Section - Features */}
      <div className="w-full space-y-6 text-left lg:w-1/2">
        <h3 className="text-2xl font-semibold text-gray-900">Features</h3>

        <div>
          <h4 className="text-base font-semibold text-gray-800">
            Swap Cryptocurrencies Instantly
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Exchange your favorite coins with minimal fees and real-time market
            rates.
          </p>
        </div>

        <div>
          <h4 className="text-base font-semibold text-gray-800">
            Secure Deposits & Fast Withdrawals
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Deposit and withdraw cryptocurrencies seamlessly. All transactions
            are processed securely and confirmed via blockchain.
          </p>
        </div>

        <div>
          <h4 className="text-base font-semibold text-gray-800">
            4% Additional Bonus on Every Deposit
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Earn an extra 4% bonus on every deposit you make – automatically
            credited to your wallet.
          </p>
        </div>
      </div>
    </div>
  )
}
