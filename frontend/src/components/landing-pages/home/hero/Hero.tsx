import { AnimatePresence } from "framer-motion"

import Content from "./Content"

export default function Hero() {
  return (
    <AnimatePresence>
      <div className="bg-hero-gradient">
        <Content />
      </div>
    </AnimatePresence>
  )
}
