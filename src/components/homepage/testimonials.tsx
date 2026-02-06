import { Card, CardContent } from '@/components/ui/card'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CEO, TechStart India',
    company: 'E-commerce',
    content: 'StratCrowd transformed our online presence. Our ROAS went from 2x to 8x within 3 months. Their team truly understands digital marketing!',
    rating: 5
  },
  {
    name: 'Priya Patel',
    role: 'Marketing Director',
    company: 'Real Estate',
    content: 'The results have been phenomenal. We went from 50 leads/month to 500+ leads/month. Highly recommend their performance marketing services.',
    rating: 5
  },
  {
    name: 'Amit Joshi',
    role: 'Founder',
    company: 'Healthcare Startup',
    content: 'Professional, responsive, and results-driven. StratCrowd helped us scale from local to national presence with strategic SEO and content.',
    rating: 5
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Business Owner',
    company: 'Fashion Boutique',
    content: 'Our social media engagement increased by 300% after partnering with StratCrowd. Their creative team is exceptional!',
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have achieved.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-2 hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="mb-6">
                  <Quote className="h-8 w-8 text-blue-200 mb-4" />
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {testimonial.content}
                  </p>
                </div>

                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600 font-medium">{testimonial.company}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
