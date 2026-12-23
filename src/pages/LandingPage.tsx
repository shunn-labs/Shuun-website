import { ContactSection } from '../components/ContactSection'
import { FilmSection } from '../components/FilmSection'
import { Hero } from '../components/Hero'
import { OfferingsSection } from '../components/OfferingsSection'
import { ProblemSection } from '../components/ProblemSection'
import { SolutionSection } from '../components/SolutionSection'
import { TeamSection } from '../components/TeamSection'
import { ZeroSection } from '../components/ZeroSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function LandingPage() {
  useDocumentTitle()

  return (
    <main>
      <Hero />
      <ZeroSection />
      <ProblemSection />
      <SolutionSection />
      <FilmSection />
      <OfferingsSection />
      <TeamSection />
      <ContactSection />
    </main>
  )
}
