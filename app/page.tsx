import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { JourneySection } from "@/components/journey-section"
import { EducationSection } from "@/components/education-section"
import { SkillsSection } from "@/components/skills-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFDF8]">
      <Navbar />
      <HeroSection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B8956C]/40 to-transparent" />
      <AboutSection />
      <JourneySection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B8956C]/40 to-transparent" />
      <EducationSection />
      <SkillsSection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B8956C]/40 to-transparent" />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
