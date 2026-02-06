import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: '₹25,000',
    period: '/month',
    description: 'Perfect for small businesses getting started with digital marketing.',
    features: [
      'Social Media Management',
      'Basic SEO Optimization',
      'Monthly Performance Report',
      'Email Support',
      '2 Creative Posts/Week'
    ],
    highlighted: false
  },
  {
    name: 'Growth',
    price: '₹50,000',
    period: '/month',
    description: 'Ideal for growing businesses ready to scale their marketing efforts.',
    features: [
      'Performance Marketing (Meta Ads)',
      'Advanced SEO & Content',
      'Weekly Performance Report',
      'Priority Support',
      '5 Creative Posts/Week',
      'Landing Page Design',
      'Monthly Strategy Call'
    ],
    highlighted: true
  },
  {
    name: 'Pro',
    price: '₹1,00,000',
    period: '/month',
    description: 'Full-service digital marketing for established brands.',
    features: [
      'Multi-Channel Ad Management',
      'Comprehensive SEO Strategy',
      'Daily Performance Tracking',
      'Dedicated Account Manager',
      'Unlimited Creatives',
      'Website Optimization',
      'Video Production',
      'Weekly Strategy Meeting'
    ],
    highlighted: false
  }
]

export function PricingSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible pricing to fit your business needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${
                plan.highlighted
                  ? 'border-2 border-blue-500 shadow-2xl scale-105'
                  : 'border-2 border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-blue-800 text-white text-sm font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="pb-8">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900'
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  <Link href="/contact">Get Started</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Need a custom plan? Let's build one for your business.</p>
          <Button variant="outline" size="lg" asChild>
            <Link href="/contact">Request Custom Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
