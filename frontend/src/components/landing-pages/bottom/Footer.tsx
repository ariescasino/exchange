import Image from "next/image"
import Link from "next/link"
import { connection } from "next/server"

import Logo from "@/components/Logo"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const socials: { url: string; icon: string }[] = [
  { url: "https://www.facebook.com", icon: "/icons/social/facebook" },
  { url: "https://www.x.com/", icon: "/icons/social/x" },
  {
    url: "https://www.linkedin.com/",
    icon: "/icons/social/linkedin",
  },
]

async function Footer() {
  await connection()

  return (
    <div className="">
      <div className="shadow-[0px_4px_200px_0px_hsla(173, 59%, 94%, 0.2)] flex flex-col items-start justify-between gap-12 rounded-3xl bg-white p-8 pb-[58px] lg:gap-24 lg:pl-16 lg:pr-8 lg:pt-16 min-[1100px]:flex-row">
        <div className="space-y-12">
          <div className="space-y-4">
            <Logo />

            <div className="w-80 space-y-6">
              <p>
                The most trusted cryptocurrency exchange platform with
                cutting-edge security and lightning-fast transactions.
              </p>
            </div>
            <div className="space-y-6">
              <Select defaultValue="eng">
                <SelectTrigger className="w-auto min-w-[100px] px-3 py-2">
                  <SelectValue placeholder="Currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="eng">English</SelectItem>
                  <SelectItem value="frc">French</SelectItem>
                  <SelectItem value="spa">Spanish</SelectItem>
                </SelectContent>
              </Select>

              <div className="space-x-4">
                {socials.map(({ url, icon }, i) => (
                  <Link key={i} href={url}>
                    <Image
                      alt="icon"
                      className="inline-block"
                      src={`${icon}-outline.svg`}
                      width={20}
                      height={20}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <p className="text-sm font-normal text-neutral-400">
            &copy; {new Date().getFullYear()} CryptoEx. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="space-y-4">
            <p className="text-base font-medium tracking-wider text-black">
              Platform
            </p>
            <div className="space-y-2">
              <p className="text-sm font-normal text-neutral-500">Dashboard</p>
              <p className="text-sm font-normal text-neutral-500">
                Swap Crypto
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Deposit Funds
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Withdraw Funds
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Transaction History
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-base font-medium tracking-wider text-black">
              Support
            </p>
            <div className="space-y-2">
              <p className="text-sm font-normal text-neutral-500">
                Help Center
              </p>
              <p className="text-sm font-normal text-neutral-500">FAQ</p>
              <p className="text-sm font-normal text-neutral-500">
                Security Guidelines
              </p>
              <p className="text-sm font-normal text-neutral-500">
                KYC Verification
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Report an Issue
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-base font-medium tracking-wider text-black">
              Legal & Trust
            </p>
            <div className="space-y-2">
              <p className="text-sm font-normal text-neutral-500">
                Terms of Service
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Privacy Policy
              </p>
              <p className="text-sm font-normal text-neutral-500">
                AML / KYC Policy
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Cookie Policy
              </p>
              <p className="text-sm font-normal text-neutral-500">
                Risk Disclosure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
