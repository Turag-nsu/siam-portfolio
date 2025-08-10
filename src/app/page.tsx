import { HeroSection } from '@/components/sections/hero-section'
import { AboutSection } from '@/components/sections/about-section'
import { ResearchSection } from '@/components/sections/research-section'
import { PublicationsSection } from '@/components/sections/publications-section'
import { SkillsSection } from '@/components/sections/skills-section'
import { ContactSection } from '@/components/sections/contact-section'

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <PublicationsSection />
      <SkillsSection />
      <ContactSection />
    </div>
  )
}
