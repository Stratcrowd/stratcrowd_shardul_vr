import { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Mail, Phone, Award, Users, Target, Heart, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - StratCrowd Digital Marketing Agency',
  description: 'Learn about StratCrowd - Pune\'s leading digital marketing agency. Our mission, vision, values, and the team behind your success.',
}

const team = [
  {
    name: 'Shardul',
    role: 'Founder & CEO',
    bio: 'Visionary leader with 8+ years in digital marketing. Passionate about helping businesses scale through data-driven strategies.',
    image: '/images/founder.jpg'
  },
  {
    name: 'Team Member',
    role: 'Marketing Strategist',
    bio: 'Expert in performance marketing and campaign optimization. Delivers exceptional ROAS for clients.',
    image: '/images/team-1.jpg'
  },
  {
    name: 'Team Member',
    role: 'Creative Director',
    bio: 'Creative mind behind compelling campaigns. Specializes in visual storytelling and brand identity.',
    image: '/images/team-2.jpg'
  },
  {
    name: 'Team Member',
    role: 'SEO Specialist',
    bio: 'SEO wizard who boosts organic rankings and drives sustainable traffic growth.',
    image: '/images/team-3.jpg'
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About StratCrowd
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            We're on a mission to transform how businesses grow in the digital age.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <p>
              StratCrowd was born from a simple observation: too many businesses were struggling to navigate the complex digital marketing landscape. We saw talented entrepreneurs with great products failing to reach their potential because they lacked the right digital strategies.
            </p>
            <p>
              Founded in Pune with a vision to democratize access to world-class digital marketing, we've grown from a small team of passionate marketers to a full-service agency serving businesses across India and beyond. Our journey has been defined by one core principle: our clients' success is our success.
            </p>
            <p>
              Today, StratCrowd stands as a testament to what's possible when creativity meets data, when strategy meets execution, and when a team truly cares about delivering results. We've helped over 500 businesses scale their digital presence, achieve remarkable ROAS, and build lasting brands.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Data-Driven</h3>
              <p className="text-gray-600">Every decision backed by data and measurable results.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Client-First</h3>
              <p className="text-gray-600">Your success is our priority. We're invested in your growth.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-pink-100 flex items-center justify-center">
                <Users className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Transparency</h3>
              <p className="text-gray-600">No hidden fees or surprises. Clear reporting always.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600">We don't settle for good. We deliver exceptional results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="h-32 w-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Ready to Work with Us?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss how we can help your business grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-800" asChild>
              <a href="mailto:hello@stratcrowd.com">
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
