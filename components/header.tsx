"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { WaitlistModal } from "@/components/waitlist-modal"

export function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <header className="fixed top-4 left-4 right-4 z-50 bg-black/90 backdrop-blur-md border border-neutral-800 rounded-2xl shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-bold tracking-wider">NewFlowAI</div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-neutral-300 hover:text-white transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("demo")}
              className="text-neutral-300 hover:text-white transition-colors"
            >
              Demo
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-neutral-300 hover:text-white transition-colors"
            >
              FAQ
            </button>
          </nav>

          {/* Join Waitlist Button - Rounded to match the other button */}
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black hover:bg-gray-200 font-semibold px-8 py-3 rounded-lg"
          >
            Join Waitlist
          </Button>
        </div>
      </header>

      <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
