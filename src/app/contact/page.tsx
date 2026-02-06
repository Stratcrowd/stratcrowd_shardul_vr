import { Metadata } from 'next'
import { ContactFormSection } from '@/components/homepage/contact-form'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us - StratCrowd Digital Marketing Agency',
  description: 'Get in touch with StratCrowd. Free consultation for digital marketing services in Pune. Call us, email, or visit our office.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Ready to grow your business? Let's start a conversation.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Visit Us</h3>
                <p className="text-gray-600 text-sm">
                  StratCrowd Office<br />
                  Pune, Maharashtra<br />
                  India 411001
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 text-sm">
                  <a href="tel:+919876543210" className="hover:text-blue-600">
                    +91 98765 43210
                  </a>
                  <br />
                  <span className="text-xs text-gray-500">Mon-Sat, 9 AM - 6 PM</span>
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600 text-sm">
                  <a href="mailto:hello@stratcrowd.com" className="hover:text-blue-600">
                    hello@stratcrowd.com
                  </a>
                  <br />
                  <span className="text-xs text-gray-500">Response within 24 hours</span>
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Find Us on Google Maps
              </h2>
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.8!3d18.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMwJzAwLjAiTiA3M8KwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Business Hours
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Monday - Friday</div>
                    <div className="text-gray-600">9:00 AM - 6:00 PM IST</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Saturday</div>
                    <div className="text-gray-600">10:00 AM - 4:00 PM IST</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="h-5 w-5 text-red-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Sunday</div>
                    <div className="text-gray-600">Closed</div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Emergency Support
                </h3>
                <p className="text-gray-600 text-sm">
                  For urgent matters outside business hours, please reach out via WhatsApp.
                </p>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-green-600 font-semibold hover:text-green-700"
                >
                  WhatsApp Us →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactFormSection />
    </main>
  )
}
