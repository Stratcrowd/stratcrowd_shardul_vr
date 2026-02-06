import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const faqs = [
  {
    question: "What's the minimum ad budget I should have?",
    answer: "We recommend a minimum monthly ad budget of ₹25,000 for Meta Ads and ₹50,000 for Google Ads to see meaningful results. However, we work with businesses of all sizes and can create strategies that fit your budget."
  },
  {
    question: "How long does it take to see results?",
    answer: "For paid advertising (Meta/Google Ads), you can start seeing results within the first week. For SEO and organic growth, it typically takes 3-6 months to see significant improvements in rankings and traffic."
  },
  {
    question: "Do I need to sign a long-term contract?",
    answer: "No, we work on a month-to-month basis. However, we recommend a minimum commitment of 3 months for paid advertising and 6 months for SEO to see sustainable results."
  },
  {
    question: "What's included in the monthly reporting?",
    answer: "Our monthly reports include: campaign performance metrics (impressions, clicks, conversions, ROAS), budget utilization, audience insights, A/B test results, and actionable recommendations for improvement."
  },
  {
    question: "Do you work with businesses outside Pune?",
    answer: "Yes! While we're based in Pune, we work with businesses across India and globally. All our services can be delivered remotely with regular video calls and digital collaboration."
  },
  {
    question: "Can you help with website development?",
    answer: "Yes, we offer complete website design and development services. We create responsive, SEO-friendly websites optimized for conversions, including landing pages, e-commerce sites, and corporate websites."
  },
  {
    question: "What makes StratCrowd different from other agencies?",
    answer: "We focus on data-driven strategies, transparent reporting, and dedicated account management. Unlike many agencies, we don't just run campaigns—we become your growth partner, continuously optimizing and scaling what works."
  },
  {
    question: "Do you offer a free consultation?",
    answer: "Yes! We offer a free 30-minute consultation where we discuss your business goals, current challenges, and potential marketing strategies. No obligations attached."
  }
]

export function FAQSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Everything you need to know about working with StratCrowd.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-2 rounded-lg px-6 data-[state=open]:border-blue-200"
            >
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-blue-600">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
