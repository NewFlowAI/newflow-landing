"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CheckCircle, X } from "lucide-react"
import { createClient } from "@/lib/supabase"

interface WaitlistModalProps {
  isOpen: boolean
  onClose: () => void
}

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    setError("")

    try {
      const supabase = createClient()

      const { error: insertError } = await supabase.from("waitlist").insert([
        {
          email: email,
          name: name || null,
          created_at: new Date().toISOString(),
        },
      ])

      if (insertError) {
        if (insertError.code === "23505") {
          setError("This email is already on our waitlist!")
        } else {
          setError("Something went wrong. Please try again.")
        }
        setIsLoading(false)
        return
      }

      setIsSubmitted(true)
      setIsLoading(false)
      setEmail("")
      setName("")

      // Auto close after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        onClose()
      }, 3000)
    } catch (err) {
      setError("Something went wrong. Please try again.")
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    setIsSubmitted(false)
    setError("")
    setEmail("")
    setName("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-neutral-900 border-neutral-700 text-white max-w-md">
        <DialogHeader className="relative">
          <DialogTitle className="text-xl font-semibold text-center">Join the Waitlist</DialogTitle>
          <button
            onClick={handleClose}
            className="absolute right-0 top-0 text-neutral-400 hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </DialogHeader>

        {isSubmitted ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-green-400 mb-2">You're on the list!</h3>
            <p className="text-neutral-300">We'll notify you when NewFlowAI is ready.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div>
              <Input
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-neutral-800 border-neutral-600 text-white placeholder-neutral-400 focus:border-neutral-500"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-neutral-800 border-neutral-600 text-white placeholder-neutral-400 focus:border-neutral-500"
              />
            </div>

            {error && <p className="text-red-400 text-sm text-center">{error}</p>}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black hover:bg-gray-200 font-semibold rounded-none"
            >
              {isLoading ? "Joining..." : "Join Waitlist"}
            </Button>

            <p className="text-xs text-neutral-400 text-center">No spam, just updates about NewFlowAI.</p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
