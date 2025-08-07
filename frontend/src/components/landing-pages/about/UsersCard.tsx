import { FaChartLine, FaGlobe, FaUsers, FaWallet } from "react-icons/fa"

export default function UserCard() {
  return (
    <div className="space-y-12 px-5 pb-12 pt-[100px] text-center text-[#0052FE] md:px-10 lg:px-40">
      <div className="mx-auto grid w-fit grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <h3 className="text-xl font-bold">2M+</h3>
          <p className="text-gray-600">Active Users</p>
        </div>
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <h3 className="text-xl font-bold">100+</h3>
          <p className="text-gray-600">Countries Supported</p>
        </div>
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <h3 className="text-xl font-bold">$50B+</h3>
          <p className="text-gray-600">Trading Volume</p>
        </div>
        <div className="flex flex-col items-center rounded-lg border p-6 shadow-sm">
          <h3 className="text-xl font-bold">4+</h3>
          <p className="text-gray-600">Years of Experience</p>
        </div>
      </div>
    </div>
  )
}
