"use client"

import { Play } from "lucide-react"

export function DemoSection() {
  return (
    <section id="demo" className="py-24 px-4 bg-neutral-950">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-6">See how it works</h3>
        <p className="text-neutral-400 mb-12 text-lg">
          Watch our AI assistant transform your work into a comprehensive performance review
        </p>

        {/* Demo placeholder - replace with actual video */}
        <div className="relative bg-neutral-900 rounded-2xl p-12 mb-8 border border-neutral-800">
          <div className="aspect-video bg-neutral-800 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900"></div>
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
              <p className="text-neutral-300 text-lg">Demo Video Coming Soon</p>
              <p className="text-neutral-500 text-sm mt-2">15-second preview of NewFlowAI in action</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
