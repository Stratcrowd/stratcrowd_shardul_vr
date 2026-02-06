import { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowUpRight, TrendingUp, Users, Target } from 'lucide-react'
import Link from 'next/link'

const caseStudies = [
  {
    id: 1,
    title: 'E-commerce ROAS Boost',
    client: 'Fashion Brand',
    industry: 'E-commerce',
    before: { leads: 50, roas: 2, reach: 10000 },
    after: { leads: 500, roas: 8, reach: 250000 },
    description: 'Transformed a struggling e-commerce brand with strategic Meta Ads and creative optimization.',
    tags: ['Meta Ads', 'Creative', 'E-commerce'],
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 2,
    title: 'Local SEO Domination',
    client: 'Healthcare Clinic',
    industry: 'Healthcare',
    before: { leads: 20, roas: 0, reach: 500 },
    after: { leads: 150, roas: 0, reach: 5000 },
    description: 'Ranked #1 on Google Maps and organic search for all major local keywords.',
    tags: ['SEO', 'Local SEO', 'Google Business'],
    color: 'from-green-400 to-green-600'
  },
  {
    id: 3,
    title: 'SaaS Growth Explosion',
    client: 'Tech Startup',
    industry: 'SaaS',
    before: { leads: 30, roas: 3, reach: 50000 },
    after: { leads: 300, roas: 12, reach: 500000 },
    description: 'Scaled a SaaS startup from seed stage to Series A with comprehensive digital marketing.',
    tags: ['Google Ads', 'LinkedIn', 'Content Marketing'],
    color: 'from-purple-400 to-purple-600'
  }
]

export const metadata: Metadata = {
  title: 'Case Studies - StratCrowd Digital Marketing Agency',
  description: 'See our success stories. Real results, real ROAS, real growth. Digital marketing case studies from our clients across various industries.',
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Success Stories
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Real results, real ROAS, real growth. See what we've achieved for our clients.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2">10x</div>
                <div className="text-gray-600">Average ROAS Increase</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-50 to-white border-2 border-green-200">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">500+</div>
                <div className="text-gray-600">Projects Delivered</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2">95%</div>
                <div className="text-gray-600">Client Retention</div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study) => (
              <Card key={study.id} className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className={`h-64 lg:h-auto bg-gradient-to-br ${study.color} flex items-center justify-center`}>
                    <div className="text-white text-center p-8">
                      <div className="text-6xl font-bold mb-2">{study.title.split(' ')[0]}</div>
                      <div className="text-2xl font-medium">{study.title.split(' ').slice(1).join(' ')}</div>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-2xl mb-2">{study.title}</CardTitle>
                      <div className="text-gray-600">{study.client} • {study.industry}</div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <p className="text-gray-700 mb-6">{study.description}</p>

                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center">
                          <div className="flex items-center justify-center h-8 w-8 mx-auto mb-2 rounded-full bg-red-100">
                            <ArrowUpRight className="h-4 w-4 text-red-600" />
                          </div>
                          <div className="text-sm text-gray-600">Before</div>
                          <div className="font-bold text-gray-900">{study.before.leads} leads</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center h-8 w-8 mx-auto mb-2 rounded-full bg-green-100">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="text-sm text-gray-600">After</div>
                          <div className="font-bold text-gray-900">{study.after.leads} leads</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center h-8 w-8 mx-auto mb-2 rounded-full bg-blue-100">
                            <TrendingUp className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="text-sm text-gray-600">Growth</div>
                          <div className="font-bold text-gray-900">
                            {Math.round((study.after.leads / study.before.leads) * 100)}%
                          </div>
                        </div>
                      </div>

                      <Button asChild className="w-full">
                        <Link href="/case-studies/{study.id}">
                          View Full Case Study
                          <ArrowUpRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Want Similar Results?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss how we can achieve these results for your business.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-800" asChild>
            <Link href="/contact">
              Get Free Consultation
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
