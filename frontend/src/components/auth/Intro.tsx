"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"

const data: {
  [key: string]: {
    image: string
  }
} = {
  login: {
    image: "/images/auth/login.png",
  },
  register: {
    image: "/images/auth/register.png",
  },
}

export default function Intro() {
  const path = usePathname()
  const page = path.split("/").at(-1) || "login"
  const content = data[page]

  return (
    <div className="col-span-7 flex h-full items-center justify-center rounded-[20px] bg-black">
      <Image
        src={content.image}
        alt="auth-chart"
        width={296}
        height={538}
        priority
      />
    </div>
  )
}
