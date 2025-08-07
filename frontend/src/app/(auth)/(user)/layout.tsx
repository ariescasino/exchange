import Intro from "@/components/auth/Intro"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
          {/* Main content: full width on mobile, span 5 on large screens */}
          <div className="col-span-1 lg:col-span-5">{children}</div>

          {/* Intro image: hidden on small screens, span 7 on large screens */}
          <div className="hidden lg:col-span-7 lg:block">
            <Intro />
          </div>
        </div>
      </body>
    </html>
  )
}
