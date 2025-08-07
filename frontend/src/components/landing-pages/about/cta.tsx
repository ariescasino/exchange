import { Button } from "@/components/ui/button"

export default function CTA() {
  return (
    <div className="px-4 py-12 sm:px-6 md:px-16 lg:px-28 xl:px-40">
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-[linear-gradient(100.19deg,_#0052FE_0%,_#2055C3_100.38%)] bg-contain bg-left bg-no-repeat px-6 py-12 text-center sm:px-12 sm:py-16">
        <h2 className="text-2xl font-medium tracking-[-0.025rem] text-white sm:text-3xl md:text-4xl">
          Ready to Start Investing
        </h2>
        <p className="max-w-2xl text-sm font-normal tracking-[0.005rem] text-neutral-300 sm:text-base md:text-lg">
          Join millions of users who trust CryptoEx for their cryptocurrency
          trading needs. Start your journey today with industry-leading security
          and support.
        </p>
        <div className="flex flex-col items-center gap-4 pt-8 sm:flex-row sm:gap-6">
          <Button className="w-full bg-white text-black sm:w-auto">
            Get Started
          </Button>
          <Button className="w-full border border-white bg-transparent text-white sm:w-auto">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}
