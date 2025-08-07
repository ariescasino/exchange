import CTA from "@/components/landing-pages/about/cta"
import Features from "@/components/landing-pages/about/Features"
import Gallery from "@/components/landing-pages/about/Gallery"
import Hero from "@/components/landing-pages/about/Hero"
import Mission from "@/components/landing-pages/about/Mission"
import UserCard from "@/components/landing-pages/about/UsersCard"

export default function About() {
  return (
    <>
      <Hero />
      <UserCard />
      <Mission />
      <Gallery />
      <Features />
      <CTA />
    </>
  )
}
