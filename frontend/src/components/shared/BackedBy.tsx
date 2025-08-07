import { FaChartLine, FaGlobe, FaUsers, FaWallet } from "react-icons/fa"

export default function BackedBy() {
  return (
    <div className="space-y-12 px-5 pb-12 pt-[100px] text-center md:px-10 lg:px-40">
      <h2 className="text-3xl font-medium">
        Get <span className="font-semibold text-blue-600">Started</span> Today
      </h2>

      <div className="mx-auto grid w-fit grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <FaChartLine className="mb-2 text-2xl text-blue-600" />
          <h3 className="text-xl font-bold">$50B+</h3>
          <p className="text-gray-600">Trading Volume</p>
        </div>
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <FaUsers className="mb-2 text-2xl text-blue-600" />
          <h3 className="text-xl font-bold">2M+</h3>
          <p className="text-gray-600">Active Users</p>
        </div>
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <FaGlobe className="mb-2 text-2xl text-blue-600" />
          <h3 className="text-xl font-bold">100+</h3>
          <p className="text-gray-600">Countries supported</p>
        </div>
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <FaWallet className="mb-2 text-2xl text-blue-600" />
          <h3 className="text-xl font-bold">$5B</h3>
          <p className="text-gray-600">Assets on platform</p>
        </div>
      </div>
    </div>
  )
}
