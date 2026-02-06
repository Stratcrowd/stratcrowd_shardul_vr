import { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    title: 'Performance Marketing',
    slug: 'performance-marketing',
    description: 'Meta Ads, Google Ads, and programmatic advertising optimized for maximum ROAS.',
    features: [
      'Campaign Strategy & Planning',
      'Creative Development',
      'A/B Testing & Optimization',
      'Audience Targeting',
      'Conversion Tracking',
      'Monthly Reporting'
    ]
  },
  {
    title: 'SEO',
    slug: 'seo',
    description: 'Comprehensive SEO services including technical, on-page, and off-page optimization.',
    features: [
      'Technical SEO Audit',
      'Keyword Research',
      'On-Page Optimization',
      'Content Strategy',
      'Link Building',
      'Local SEO'
    ]
  },
  {
    title: 'Social Media Marketing',
    slug: 'social-media',
    description: 'Strategic social media management, content creation, and paid campaigns.',
    features: [
      'Platform Strategy',
      'Content Calendar',
      'Community Management',
      'Influencer Partnerships',
      'Paid Social Campaigns',
      'Analytics & Reporting'
    ]
  },
  {
    title: 'Website Design & Development',
    slug: 'website-design',
    description: 'Responsive, SEO-friendly websites designed for conversions.',
    features: [
      'Custom Design',
      'Responsive Development',
      'Speed Optimization',
      'SEO Best Practices',
      'CMS Integration',
      'Maintenance & Support'
    ]
  },
  {
    title: 'Content Creation',
    slug: 'content-creation',
    description: 'High-quality creatives, copywriting, and marketing assets.',
    features: [
      'Graphic Design',
      'Copywriting',
      'Video Production',
      'Motion Graphics',
      'Photography',
      'Brand Assets'
    ]
  },
  {
    title: 'Landing Pages & Funnels',
    slug: 'landing-pages',
    description: 'High-converting landing pages and complete sales funnels.',
    features: [
      'Landing Page Design',
      'Copywriting',
      'A/B Testing',
      'Conversion Optimization',
      'Email Integration',
      'Analytics Setup'
    ]
  }
]

export const metadata: Metadata = {
  title: 'Services - StratCrowd Digital Marketing Agency',
  description: 'Explore our comprehensive digital marketing services including Performance Marketing, SEO, Social Media Marketing, Website Design, and more.',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions tailored to grow your business.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.slug} className="border-2 hover:shadow-xl transition-all duration-300 hover:border-blue-200">
                <CardHeader>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-blue-600 mr-3 mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/services/${service.slug}`}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            We can create a tailored marketing strategy for your specific business needs.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-800" asChild>
            <Link href="/contact">
              Request Custom Proposal
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
