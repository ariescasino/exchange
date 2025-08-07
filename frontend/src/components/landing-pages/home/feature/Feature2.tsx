import Image from "next/image"
import * as motion from "framer-motion/client"
import { ArrowDownRight, ArrowUpLeft, ArrowUpRight } from "lucide-react"

import Feature from "./Feature"
import FeatureHeader from "./featureHeader"

const animations = [
  { y: -20, opacity: 0 },
  { x: -20, opacity: 0 },
  { y: 20, opacity: 0 },
  { x: 20, opacity: 0 },
]

const cards = [
  {
    id: "btc",
    alt: "BTC Card",
    src: "/icons/landing-pages/home/btc-card.png",
  },
  {
    id: "eth",
    alt: "ETH Card",
    src: "/icons/landing-pages/home/eth-card.png",
  },
  {
    id: "usdt",
    alt: "USDT Card",
    src: "/icons/landing-pages/home/usdt-card.png",
  },
  {
    id: "xrp",
    alt: "XRP Card",
    src: "/icons/landing-pages/home/xrp-card.png",
  },
]

const assets = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$1,277.45",
    change: "+3.24%",
    direction: "up",
    icon: "/icons/crypto/BTC.svg",
  },
  {
    name: "Dogecoin",
    symbol: "DOGE",
    price: "$3,378.17",
    change: "+3.24%",
    direction: "right",
    icon: "/icons/crypto/DOGE.svg",
  },
  {
    name: "Origin Protocol",
    symbol: "OGN",
    price: "$147.32",
    change: "-3.24%",
    direction: "down",
    icon: "/icons/crypto/OGN.svg",
  },
  {
    name: "ACN Token",
    symbol: "ACN",
    price: "$1,277.45",
    change: "+3.24%",
    direction: "left",
    icon: "/icons/crypto/ACN.svg",
  },
  {
    name: "GUSD",
    symbol: "GUSD",
    price: "$1,277.45",
    change: "+3.24%",
    direction: "up",
    icon: "/icons/crypto/GUSD.svg",
  },
]

const DirectionIcon = ({ direction }: { direction: string }) => {
  switch (direction) {
    case "up":
      return <ArrowUpRight className="h-5 w-5 text-green-500" />
    case "down":
      return <ArrowDownRight className="h-5 w-5 text-red-500" />
    case "left":
      return <ArrowUpLeft className="h-5 w-5 text-green-500" />
    case "right":
      return <ArrowUpRight className="h-5 w-5 rotate-90 text-green-500" />
    default:
      return null
  }
}

export default function StatsCards() {
  return (
    <Feature className="bg-primary-50 bg-home-feature-gradient-1">
      <FeatureHeader
        subTitle="Trade and Invest in over 100 Cryptocurrencies"
        description="Explore crypto like Bitcoin, Ethereum, and Solana"
      />

      {/* Cards Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full px-4 py-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={animations[i]}
              whileInView={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="w-full overflow-hidden rounded-2xl border bg-white shadow-md"
            >
              <Image
                src={card.src}
                alt={card.alt}
                width={500}
                height={300}
                className="h-auto w-full object-cover"
                priority
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Table Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full px-4 py-8 md:px-10"
      >
        <div className="mx-auto max-w-6xl space-y-4 p-4">
          {assets.map((asset, index) => (
            <motion.div
              key={asset.symbol}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-start justify-between gap-4 rounded-xl bg-white p-4 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:gap-2"
            >
              {/* Left: Icon and name */}
              <div className="flex items-center gap-4">
                <Image
                  src={asset.icon}
                  alt={asset.name}
                  width={36}
                  height={36}
                />
                <div>
                  <p className="font-medium text-gray-900">{asset.name}</p>
                  <p className="text-sm text-gray-500">{asset.symbol}</p>
                </div>
              </div>

              {/* Center: Arrow + Price + Change */}
              <div className="ml-auto flex items-center gap-4">
                <DirectionIcon direction={asset.direction} />
                <p className="font-semibold text-blue-600">{asset.price}</p>
                <span
                  className={`rounded-full px-2 py-1 text-sm font-medium ${
                    asset.change.startsWith("+")
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {asset.change}
                </span>
              </div>

              {/* Right: CTA */}
              <button className="ml-auto rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
                Trade Now
              </button>
            </motion.div>
          ))}

          {/* Footer Button */}
          <div className="flex justify-center pt-4">
            <button className="rounded-full bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-700">
              See More Assets
            </button>
          </div>
        </div>
      </motion.div>
    </Feature>
  )
}
