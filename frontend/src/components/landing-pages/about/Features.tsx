
function Features() {
  return (
    <div className="bg-white px-4 py-16 text-center sm:px-6 md:px-10 lg:px-20 xl:px-40">
      {/* Header */}
      <h2 className="text-2xl font-semibold text-black sm:text-3xl md:text-4xl">
        Why Choose <span className="text-blue-600">Us?</span>
      </h2>
      <p className="mt-3 text-xs text-neutral-500 sm:text-sm md:text-base max-w-2xl mx-auto">
        Discover what makes us the preferred choice for millions of crypto
        exchangers worldwide
      </p>

      {/* Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Real-time Market Data",
            desc: "Access real-time swap rates, advanced technical analysis tools, and comprehensive market charts to make informed trading decisions.",
          },
          {
            title: "Trusted by a Growing Crypto Community",
            desc: "Users from around the globe rely on our platform for secure, smooth, and rewarding crypto transactions.",
          },
          {
            title: "Built with Simplicity and Speed in Mind",
            desc: "We prioritize user experience — whether you're depositing, withdrawing, or swapping, it all feels effortless.",
          },
          {
            title: "Transparency at Every Step",
            desc: "From transaction history to bonus rewards, every action is trackable and clear — no hidden surprises.",
          },
          {
            title: "Secure Wallet Management",
            desc: "Track all your assets in one secure wallet with admin-controlled operations and multi-layer security protocols.",
          },
          {
            title: "Real Value for Your Crypto",
            desc: "With our exclusive 4% deposit bonus and competitive swap rates, your crypto goes further here.",
          },
        ].map((card, i) => (
          <div
            key={i}
            className="flex flex-col justify-between rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md h-full"
          >
            <h3 className="text-base font-semibold text-black sm:text-lg">
              {card.title}
            </h3>
            <p className="mt-2 text-left text-xs text-neutral-500 sm:text-sm">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Features
