import { FaBullseye, FaEye, FaGlobe, FaUsers } from "react-icons/fa"

function Mission() {
  return (
    <div className="bg-white px-6 py-20 text-center sm:px-10 md:px-20 lg:px-40">
      {/* Header */}
      <h2 className="text-3xl font-semibold text-black md:text-4xl">
        Our Core <span className="text-blue-600">Values</span>
      </h2>
      <p className="mt-3 text-sm text-neutral-500 md:text-base">
        What drives us every day to build the best cryptocurrency platform
      </p>

      {/* Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Card 1 */}
        <div className="flex flex-col items-start rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaBullseye className="mb-3 text-xl text-blue-600" />
          <h3 className="text-lg font-semibold text-black">Our Mission</h3>
          <p className="mt-2 text-left text-sm text-neutral-500">
            To democratize cryptocurrency trading and make digital assets
            accessible to everyone worldwide, regardless of their technical
            expertise or financial background.
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col items-start rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaUsers className="mb-3 text-xl text-blue-600" />
          <h3 className="text-lg font-semibold text-black">Our Team</h3>
          <p className="mt-2 text-left text-sm text-neutral-500">
            A diverse group of 200+ blockchain experts, developers, and
            financial professionals from 30 countries, all dedicated to
            innovation and customer satisfaction.
          </p>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col items-start rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaEye className="mb-3 text-xl text-blue-600" />
          <h3 className="text-lg font-semibold text-black">Our Vision</h3>
          <p className="mt-2 text-left text-sm text-neutral-500">
            To become the world’s most trusted and user-friendly cryptocurrency
            exchange platform, bridging traditional finance with the
            decentralized future.
          </p>
        </div>

        {/* Card 4 */}
        <div className="flex flex-col items-start rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaGlobe className="mb-3 text-xl text-blue-600" />
          <h3 className="text-lg font-semibold text-black">Global Reach</h3>
          <p className="mt-2 text-left text-sm text-neutral-500">
            Serving millions of users across 100+ countries with 24/7
            multilingual support and local expertise in every major financial
            market.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Mission
