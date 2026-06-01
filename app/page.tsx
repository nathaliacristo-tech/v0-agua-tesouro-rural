import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CarouselSection } from "@/components/carousel-section"
import { OriginSection } from "@/components/origin-section"
import { UsageSection } from "@/components/usage-section"
import { TipsSection } from "@/components/tips-section"
import { CuriositiesSection } from "@/components/curiosities-section"
import { QuizSection } from "@/components/quiz-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CarouselSection />
      <OriginSection />
      <UsageSection />
      <TipsSection />
      <CuriositiesSection />
      <QuizSection />
      <Footer />
    </main>
  )
}
