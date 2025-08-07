"use client"

import { useState } from "react"

import { Tabs, TabsContent } from "@/components/ui/tabs"

import Account from "./account"
import GettingStarted from "./getting-started"
import Payment from "./payment"
import Withdrawals from "./withdrawals"

function Main() {
  const [value, setValue] = useState("getting-started")

  return (
    <Tabs onValueChange={setValue} value={value} className="w-full">
      {/* Title */}
      <div className="flex justify-center px-4 py-8 text-center">
        <h3 className="text-3xl font-bold tracking-[-0.04rem] sm:text-4xl md:text-5xl lg:text-display-lg">
          Frequently Asked <span className="text-blue-600"> Questions</span>
        </h3>
      </div>

      {/* Content */}
      <div className="flex justify-center px-4 pb-10 sm:px-6 md:px-10 lg:px-20 xl:px-40">
        <div className="w-full max-w-4xl space-y-10 lg:space-y-20">
          <TabsContent value="getting-started">
            <GettingStarted />
          </TabsContent>
          <TabsContent value="withdrawals">
            <Withdrawals />
          </TabsContent>
          <TabsContent value="account">
            <Account />
          </TabsContent>
          <TabsContent value="payment">
            <Payment />
          </TabsContent>
        </div>
      </div>
    </Tabs>
  )
}

export default Main
