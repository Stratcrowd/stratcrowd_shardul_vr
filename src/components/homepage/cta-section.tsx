import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
          Ready to Grow Your Business?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Join 500+ businesses that have transformed their growth with StratCrowd.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" asChild>
            <Link href="/contact">
              Book a Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-green-600 border-green-600 hover:bg-green-700 text-white hover:border-green-700"
            asChild
          >
            <Link href="https://wa.me/9194006526" target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
