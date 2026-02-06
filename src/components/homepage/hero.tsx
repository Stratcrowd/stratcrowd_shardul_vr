"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, TrendingUp, Target, Zap } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="absolute inset-0 bg-grid-slate-200/[0.3] bg-[size:20px_20px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-800">
              <span className="mr-2 h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              #1 Digital Marketing Agency in Pune
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
              Scale Your Business with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Strategic Marketing
              </span>
            </h1>

            <p className="max-w-2xl text-xl text-gray-600">
              We help businesses grow through data-driven digital marketing, compelling content, and targeted advertising that delivers real results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-6">
                <Link href="/contact">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                <Link href="/case-studies">
                  View Our Work
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t">
              <div>
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">95%</div>
                <div className="text-sm text-gray-600">Client Retention</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">10x</div>
                <div className="text-sm text-gray-600">Average ROAS</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-8 shadow-2xl">
              <div className="bg-white rounded-xl p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <div className="flex-1 bg-gray-100 rounded-full h-8">
                      <div className="bg-gradient-to-r from-green-400 to-green-600 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ width: '85%' }}>
                        +285% Growth
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-blue-600" />
                    <div className="flex-1 bg-gray-100 rounded-full h-8">
                      <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ width: '92%' }}>
                        92% Conversion
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-purple-600" />
                    <div className="flex-1 bg-gray-100 rounded-full h-8">
                      <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ width: '78%' }}>
                        10x ROAS
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 animate-bounce opacity-60" />
            <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-gradient-to-br from-pink-400 to-red-500 animate-pulse opacity-60" />
          </div>
        </div>
      </div>
    </section>
  )
}
