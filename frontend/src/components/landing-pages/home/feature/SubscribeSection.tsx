"use client"

import Image from "next/image"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SubscribeSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex items-center justify-center px-4 py-16 sm:px-6 md:py-20"
    >
      <div className="flex w-full max-w-6xl flex-col items-center justify-between gap-10 p-6 md:flex-row">
        {/* Image Section (left on desktop) */}
        <div className="relative h-60 w-60 sm:h-72 sm:w-72 md:h-[260px] md:min-w-[260px]">
          <Image
            src="/images/landing-pages/home/wallet.png"
            alt="Subscribe Wallet"
            fill
            className="object-contain"
          />
        </div>

        {/* Text + Input Section */}
        <div className="flex flex-1 flex-col gap-5 text-center md:text-left">
          <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
            Stay Updated with Crypto News
          </h2>
          <p className="text-sm leading-relaxed text-gray-500">
            Get the latest market insights, trading tips, and exclusive offers
            delivered to your inbox.
          </p>

          <form className="mt-2 flex w-full max-w-md flex-col gap-3 rounded-full bg-gray-100 px-4 py-2 sm:flex-row sm:items-center">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 border-0 bg-transparent text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button type="submit" className="rounded-full px-6 py-2 text-sm">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
