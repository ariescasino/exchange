import { FaComments, FaEnvelope, FaPhoneAlt } from "react-icons/fa"

import { Button } from "@/components/ui/button"

export default function SupportOptions() {
  return (
    <section className="px-4 py-16 text-center sm:px-6 md:px-10 lg:px-20 xl:px-40">
      {/* Title */}
      <h2 className="mb-10 text-2xl font-bold text-gray-800 sm:text-3xl md:text-4xl">
        Still Need Help?
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Live Chat */}
        <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaComments className="text-3xl text-blue-600" />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            Live Chat
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Get instant help from our support team
          </p>
          <span className="mt-3 rounded-full bg-green-100 px-4 py-1 text-xs font-medium text-green-600">
            24/7 Available
          </span>
          <Button className="mt-4 bg-blue-600 text-white hover:bg-blue-700">
            Start Chat
          </Button>
        </div>

        {/* Email Support */}
        <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaEnvelope className="text-3xl text-blue-600" />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            Email Support
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Detailed assistance via email
          </p>
          <span className="mt-3 rounded-full bg-green-100 px-4 py-1 text-xs font-medium text-green-600">
            Response within 24h
          </span>
          <Button className="mt-4 bg-blue-600 text-white hover:bg-blue-700">
            Send Email
          </Button>
        </div>

        {/* Phone Support */}
        <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
          <FaPhoneAlt className="text-3xl text-blue-600" />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            Phone Support
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Speak directly with our experts
          </p>
          <span className="mt-3 rounded-full bg-green-100 px-4 py-1 text-xs font-medium text-green-600">
            Mon-Fri, 9AM–6PM EST
          </span>
          <Button className="mt-4 bg-blue-600 text-white hover:bg-blue-700">
            Call Now
          </Button>
        </div>
      </div>
    </section>
  )
}
