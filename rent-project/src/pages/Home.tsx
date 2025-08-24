import Hero from '../components/Hero'
import RecommendationGrid from '../components/Recommendationgrid'
import PopularArea from '../components/Populararea'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="bg-[#f7f9fa] min-h-screen font-sans">
      {/* Hero dengan pencarian */}
      <Hero />

      {/* Rekomendasi Hunian */}
      <section className="bg-[#f7f9fa] py-10 px-4 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-900 mb-1">Rekomendasi Hunian</h2>
        <RecommendationGrid />
      </section>

      {/* Area Terpopuler */}
      <section className="bg-[#f7f9fa] py-10 px-4 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-900 mb-1">Area Terpopuler</h2>
        <PopularArea />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
