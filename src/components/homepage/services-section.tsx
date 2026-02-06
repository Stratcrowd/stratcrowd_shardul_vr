import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  TrendingUp,
  Search,
  Share2,
  Layout,
  PenTool,
  Video,
  Smartphone,
  BarChart3,
  Globe,
  Target
} from 'lucide-react'

const services = [
  {
    title: 'Performance Marketing',
    description: 'Meta & Google Ads campaigns optimized for maximum ROI and conversion.',
    icon: TrendingUp,
    slug: 'performance-marketing'
  },
  {
    title: 'SEO',
    description: 'Local and organic SEO to boost your visibility on search engines.',
    icon: Search,
    slug: 'seo'
  },
  {
    title: 'Social Media Marketing',
    description: 'Strategic content, community management, and paid campaigns.',
    icon: Share2,
    slug: 'social-media'
  },
  {
    title: 'Website Design',
    description: 'Beautiful, responsive websites built for conversions and user experience.',
    icon: Layout,
    slug: 'website-design'
  },
  {
    title: 'Content Creation',
    description: 'Engaging creatives, copywriting, and marketing assets.',
    icon: PenTool,
    slug: 'content-creation'
  },
  {
    title: 'Video & Motion',
    description: 'Professional video editing and motion graphics for ads and social.',
    icon: Video,
    slug: 'video-motion'
  },
  {
    title: 'Landing Pages & Funnels',
    description: 'High-converting landing pages and sales funnels that convert.',
    icon: Target,
    slug: 'landing-pages'
  },
  {
    title: 'Branding',
    description: 'Logo design, brand identity, and strategic positioning.',
    icon: Globe,
    slug: 'branding'
  },
  {
    title: 'Email Marketing',
    description: 'Targeted email campaigns that nurture and convert leads.',
    icon: Smartphone,
    slug: 'email-marketing'
  },
  {
    title: 'Analytics & Tracking',
    description: 'GA4, Meta Pixel, and conversion tracking setup and optimization.',
    icon: BarChart3,
    slug: 'analytics'
  }
]

export function ServicesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions tailored to grow your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card key={service.slug} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full text-blue-600 hover:text-blue-700 group-hover:underline" asChild>
                    <Link href={`/services/${service.slug}`}>
                      Learn More →
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900" asChild>
            <Link href="/services">
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
