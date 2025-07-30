import type { Metadata } from "next"
import { HeroSection } from "@/components/hero-section"
import { DemoSection } from "@/components/demo-section"
import { WaitlistSection } from "@/components/waitlist-section"
import { FAQSection } from "@/components/faq-section"
import { Header } from "@/components/header"

export const metadata: Metadata = {
  title: "NewFlowAI - AI Performance Review Assistant for Engineers",
  description:
    "No engineer likes writing performance reviews. So we are writing them for you. Join the waitlist for early access to our AI-powered performance review assistant.",
  openGraph: {
    title: "NewFlowAI - AI Performance Review Assistant for Engineers",
    description:
      "No engineer likes writing performance reviews. So we are writing them for you. Join the waitlist for early access.",
    url: "https://www.newflowai.com",
    siteName: "NewFlowAI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NewFlowAI - AI Performance Review Assistant for Engineers",
    description: "No engineer likes writing performance reviews. So we are writing them for you.",
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <HeroSection />
      <DemoSection />
      <WaitlistSection />
      <FAQSection />
    </main>
  )
}
