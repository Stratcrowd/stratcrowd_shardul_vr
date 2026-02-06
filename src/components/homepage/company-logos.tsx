export function CompanyLogosCarousel() {
  const companies = [
    { name: 'Brand A', color: 'from-orange-400 to-orange-600' },
    { name: 'Brand B', color: 'from-cyan-400 to-cyan-600' },
    { name: 'Brand C', color: 'from-rose-400 to-rose-600' },
    { name: 'Brand D', color: 'from-emerald-400 to-emerald-600' },
    { name: 'Brand E', color: 'from-violet-400 to-violet-600' },
    { name: 'Brand F', color: 'from-amber-400 to-amber-600' },
  ]

  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900">Companies Under StratCrowd</h3>
        <p className="text-gray-600 mt-2">Our growing family of brands</p>
      </div>

      <div className="relative">
        <div className="flex space-x-12 animate-marquee-reverse">
          {[...companies, ...companies, ...companies].map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className={`flex-shrink-0 h-16 w-48 rounded-lg bg-gradient-to-br ${company.color} flex items-center justify-center text-white font-bold text-xl opacity-80 hover:opacity-100 transition-opacity`}
            >
              {company.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
