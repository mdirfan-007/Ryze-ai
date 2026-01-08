import React from 'react'

const features = [
  {
    title: 'AI-Powered Analytics',
    desc: 'Turn complex data into clear, actionable insights using intelligent AI models.'
  },
  {
    title: 'Smart Automation',
    desc: 'Automate repetitive workflows and decision-making processes effortlessly.'
  },
  {
    title: 'Real-Time Performance Tracking',
    desc: 'Monitor key metrics in real time with intuitive dashboards and reports.'
  },
  {
    title: 'Team Collaboration',
    desc: 'Share insights and collaborate seamlessly with centralized data access.'
  }
]

const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">
          Powerful Features Built for Growth
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
