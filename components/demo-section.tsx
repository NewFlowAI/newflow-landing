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

        {/* Demo video */}
        <div className="relative bg-neutral-900 rounded-2xl p-12 mb-8 border border-neutral-800">
          <div className="aspect-video bg-neutral-800 rounded-lg overflow-hidden relative">
            <video
              className="w-full h-full object-cover rounded-lg"
              controls
              muted
              loop
              playsInline
              poster="/placeholder.jpg"
            >
              <source src="/demo-video.mp4" type="video/mp4" />
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                  <p className="text-neutral-300 text-lg">Your browser doesn't support video playback</p>
                </div>
              </div>
            </video>
          </div>
        </div>
      </div>
    </section>
  )
}
