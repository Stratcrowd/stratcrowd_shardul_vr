export function ClientLogosCarousel() {
  const logos = [
    { name: 'Client 1', color: 'from-blue-400 to-blue-600' },
    { name: 'Client 2', color: 'from-purple-400 to-purple-600' },
    { name: 'Client 3', color: 'from-pink-400 to-pink-600' },
    { name: 'Client 4', color: 'from-green-400 to-green-600' },
    { name: 'Client 5', color: 'from-yellow-400 to-yellow-600' },
    { name: 'Client 6', color: 'from-red-400 to-red-600' },
    { name: 'Client 7', color: 'from-indigo-400 to-indigo-600' },
    { name: 'Client 8', color: 'from-teal-400 to-teal-600' },
  ]

  return (
    <section className="py-12 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900">Trusted by 500+ Businesses</h3>
        <p className="text-gray-600 mt-2">See what our clients are saying about us</p>
      </div>

      <div className="relative">
        <div className="flex space-x-12 animate-marquee">
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className={`flex-shrink-0 h-16 w-48 rounded-lg bg-gradient-to-br ${logo.color} flex items-center justify-center text-white font-bold text-xl opacity-80 hover:opacity-100 transition-opacity`}
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
