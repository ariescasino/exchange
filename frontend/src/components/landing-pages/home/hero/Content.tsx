import GetStarted from "./get-started"

export default function Content() {
  return (
    <div className="overflow-x-hidden px-5 pb-10 pt-8 md:px-10 lg:px-40 lg:pb-20 lg:pt-16">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-[118px]">
        {/* Left Content */}
        <div className="order-1 w-full space-y-8 lg:order-none lg:w-[47%]">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-2xl font-bold tracking-[-0.04rem] text-black sm:text-4xl md:text-5xl lg:text-display-lg">
              Simple & Secure{" "}
              <span className="font-semibold text-blue-600">
                Crypto Exchange
              </span>{" "}
              for Everyone
            </h1>
            <p className="text-base font-normal text-neutral-500 sm:text-lg">
              Buy, sell, and manage your favorite cryptocurrencies with ease.{" "}
              <br className="hidden sm:block" /> Take full control of your
              money.
            </p>
          </div>
          <div className="flex justify-center lg:justify-start">
            <GetStarted />
          </div>
        </div>

        {/* Right Image */}
        <div className="relative order-2 mb-8 flex w-full justify-center lg:order-none lg:mb-0 lg:h-[480px] lg:w-[53%]">
          <img
            src="/icons/landing-pages/home/hero.png"
            alt="Hero Line"
            className="h-64 w-auto rounded-md object-contain sm:h-80 md:h-96 lg:absolute lg:left-0 lg:top-0 lg:h-full lg:w-full lg:object-cover"
          />
        </div>
      </div>
    </div>
  )
}
