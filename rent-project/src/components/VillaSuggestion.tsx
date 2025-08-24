import { Link } from 'react-router-dom'
import VillaCard from './Villacard'
import vila1 from '../assets/viges/vila1.jpg'
import vila2 from '../assets/viges/vila2.jpg'
import vila3 from '../assets/viges/vila3.webp'

// Tipe untuk data villa singkat
type VillaSummary = {
  id: string
  name: string
  image: string
  price: string
  location: string
  rating?: number
}

// Daftar villa yang direkomendasikan
const suggestedVillas: VillaSummary[] = [
  {
    id: '9',
    name: 'Villa Gunung View',
    image: vila1,
    price: 'Rp2.900.000/hari',
    location: 'Cisarua, Bogor',
    rating: 4.5,
  },
  {
    id: '10',
    name: 'Villa Lavender',
    image: vila2,
    price: 'Rp3.400.000/hari',
    location: 'Lembang, Bandung',
    rating: 4.7,
  },
  {
    id: '11',
    name: 'Villa Seaside',
    image: vila3,
    price: 'Rp3.900.000/hari',
    location: 'Denpasar, Bali',
    rating: 4.8,
  },
]

// ✅ Daftar ID yang termasuk villa rekomendasi
// eslint-disable-next-line react-refresh/only-export-components
export const suggestedVillaIds = suggestedVillas.map((villa) => villa.id)

// Komponen utama
export default function VillaSuggestion({ excludeId }: { excludeId?: string }) {
  const filteredVillas = suggestedVillas.filter((villa) => villa.id !== excludeId)

  if (filteredVillas.length === 0) return null // jika kosong, tidak render

  return (
    <section className="bg-[#f7f9fa] mt-12">
      <h2 className="text-xl font-bold mb-4 text-blue-900">Rekomendasi Lainnya</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVillas.map((villa) => (
          <Link
            to={`/villa/${villa.id}`}
            key={villa.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300"
          >
            <VillaCard {...villa} />
          </Link>
        ))}
      </div>
    </section>
  )
}
