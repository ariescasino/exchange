import Feature2 from "@/components/landing-pages/home/feature/Feature2"
import SubscribeSection from "@/components/landing-pages/home/feature/SubscribeSection"
import WelcomeBonus from "@/components/landing-pages/home/feature/WelcomeBonus"
import Hero from "@/components/landing-pages/home/hero/Hero"
import BackedBy from "@/components/shared/BackedBy"

export default function Home() {
  return (
    <>
      <Hero />
      <BackedBy />
      <WelcomeBonus />
      <Feature2 />
      <SubscribeSection />
    </>
  )
}
