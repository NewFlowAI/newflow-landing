"use client"

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-24">
      {/* Background geometric elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 border border-neutral-600 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-neutral-600 rounded-lg rotate-45"></div>
        <div className="absolute top-1/2 left-10 w-32 h-32 border border-neutral-600 rotate-12"></div>
      </div>

      <div className="text-center max-w-4xl mx-auto relative z-10">
        {/* Logo/Brand */}
        <div className="mb-12">
          <h1 className="text-2xl font-bold tracking-wider">NewFlowAI</h1>
        </div>

        {/* Main headline */}
        <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          No engineer likes writing{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-400">
            performance reviews
          </span>
        </h2>

        {/* Subheadline */}
        <p className="text-2xl md:text-3xl text-neutral-300 mb-12 font-light">So we are writing them for you.</p>

        {/* Subtle description */}
        <p className="text-neutral-500 mt-8 text-sm max-w-2xl mx-auto">
          AI-powered performance review assistant for software engineers
        </p>
      </div>
    </section>
  )
}
