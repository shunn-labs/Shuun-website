import { ContactSection } from '../components/ContactSection'
import { Hero } from '../components/Hero'
import { OfferingsSection } from '../components/OfferingsSection'
import { ProblemSection } from '../components/ProblemSection'
import { SolutionSection } from '../components/SolutionSection'
import { TeamSection } from '../components/TeamSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function LandingPage() {
  useDocumentTitle()

  return (
    <main className="bg-paper">
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <OfferingsSection />
      <TeamSection />
      <ContactSection />
    </main>
  )
}
