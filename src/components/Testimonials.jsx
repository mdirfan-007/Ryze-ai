import React from 'react'

const testimonials = [
  {
    quote:
      'Ryze transformed the way we analyze data. Our decision-making is faster and more accurate than ever.',
    name: 'Product Manager',
    company: 'SaaS Startup'
  },
  {
    quote:
      'The insights we get from Ryze helped us identify growth opportunities we were missing.',
    name: 'Founder',
    company: 'Tech Company'
  }
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">
          What Our Users Say
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-xl border border-gray-200"
            >
              <p className="text-gray-700 italic">“{t.quote}”</p>
              <p className="mt-4 font-semibold text-gray-900">
                {t.name}
              </p>
              <p className="text-sm text-gray-500">
                {t.company}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
