import React from 'react'

const Hero = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="inline-block mb-4 px-4 py-1 text-sm font-medium bg-cyan-100 text-cyan-700 rounded-full">
          ⚡ AI-Powered Growth Platform
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Accelerate Your Business Growth <br />
          with AI-Driven Insights
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          Ryze helps teams analyze data, automate decisions, and scale faster
          using intelligent analytics and real-time insights — all from one
          powerful platform.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
            Get Started
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:border-indigo-600 hover:text-indigo-600 transition">
            Book a Demo
          </button>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Trusted by fast-growing startups and modern teams
        </p>
      </div>
    </section>
  )
}

export default Hero
