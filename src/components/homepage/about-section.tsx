import { Target, Rocket, Heart, Award } from 'lucide-react'

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            About StratCrowd
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            We're a team of passionate digital marketers, creative minds, and data analysts united by one goal: helping businesses grow.
          </p>
        </div>

        <div className="mb-16">
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Founded with a vision to transform how businesses approach digital marketing, StratCrowd has grown into Pune's leading digital marketing agency. We combine creativity with data-driven strategies to deliver measurable results for our clients across various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-4">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To empower businesses with cutting-edge digital marketing strategies that drive sustainable growth and measurable ROI.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 mb-4">
              <Rocket className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be India's most trusted digital marketing partner, known for innovation, integrity, and exceptional results.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-pink-100 mb-4">
              <Heart className="h-8 w-8 text-pink-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Values</h3>
            <p className="text-gray-600">
              Transparency, client-first approach, continuous learning, and delivering excellence in everything we do.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <Award className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Promise</h3>
            <p className="text-gray-600">
              We don't just promise results—we deliver them. Your success is our success, and we're committed to proving it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
