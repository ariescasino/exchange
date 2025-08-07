import Link from "next/link"

import { Button } from "@/components/ui/button"

function Buttons() {
  return (
    <div className="flex hidden flex-col items-start justify-between gap-10 lg:block lg:flex-row lg:items-center lg:gap-4">
      <Button className="rounded-full bg-[#0052FE] px-6 text-white hover:bg-[#0041D9] mx-2">
        <Link href="login">Log in</Link>
      </Button>
      <Button className="rounded-full bg-[#0052FE] px-6 text-white hover:bg-[#0041D9]">
        <Link href="register">Sign Up</Link>
      </Button>
    </div>
  )
}

export default Buttons
