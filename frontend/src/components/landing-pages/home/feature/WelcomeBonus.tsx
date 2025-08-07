import Image from "next/image"
import * as motion from "framer-motion/client"
import { ChevronRight } from "lucide-react"

const cryptoPairs = [
  ["DOGE", "OGN"],
  ["BTC", "XRP"],
  ["ETH", "ACT"],
  ["GUSD", "BTC"],
]

export default function WelcomeBonus() {
  return (
    <section className="flex flex-col items-center justify-center space-y-6 py-16 text-center">
      {/* Crypto Exchange Icons */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cryptoPairs.map(([left, right], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className="flex items-center space-x-2 rounded bg-white px-3 py-2 shadow"
          >
            <Image
              src={`/icons/crypto/${left}-blue.svg`}
              alt={left}
              width={20}
              height={20}
            />
            <span>=</span>
            <Image
              src={`/icons/crypto/${right}-blue.svg`}
              alt={right}
              width={20}
              height={20}
            />
          </motion.div>
        ))}
      </div>

      {/* Main Circle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex h-64 w-64 items-center justify-center rounded-full bg-[#0052FE] text-center text-white shadow-lg"
      >
        <div>
          <p className="text-lg">Unlock</p>
          <h2 className="text-4xl font-bold">Welcome Bonus</h2>
          <p className="mt-2 text-lg">Today</p>
        </div>
      </motion.div>

      {/* Bonus Boxes */}
      <div className="flex flex-col gap-4 md:flex-row">
        {["5% Bonus On $100 - $500", "10% Bonus On $501 - $5000"].map(
          (bonus, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.3 }}
              className="rounded bg-[#0052FE] px-6 py-3 text-white shadow"
            >
              {bonus}
            </motion.div>
          )
        )}
      </div>

      {/* Text Description */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="max-w-2xl text-gray-700"
      >
        <h3 className="text-xl font-semibold">
          Maximize Your <span className="text-[#0052FE]">Crypto</span> Welcome
          Bonus
        </h3>
        <p className="mt-2 text-gray-500">
          Welcome bonus available for new users only. Valid for first 30 days
          after registration. Start trading today and maximize your crypto
          potential!
        </p>
      </motion.div>

      {/* Deposit Button */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-4 rounded-full border border-[#0052FE] px-6 py-2 text-[#0052FE] transition hover:bg-[#0052FE] hover:text-white"
      >
        Deposit Crypto Now <ChevronRight className="ml-2 inline-block" />
      </motion.button>
    </section>
  )
}
