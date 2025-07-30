"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { WaitlistModal } from "@/components/waitlist-modal"

export function WaitlistSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="py-24 px-4 bg-black">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h3>
          <p className="text-neutral-400 text-lg mb-8">
            Click "Join Waitlist" to be the first to try NewFlowAI when we launch.
          </p>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black hover:bg-gray-200 font-semibold px-8 py-3 rounded-lg"
          >
            Join Waitlist
          </Button>
        </div>
      </section>

      <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
