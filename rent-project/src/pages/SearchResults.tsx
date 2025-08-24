import { useLocation } from 'react-router-dom'
import VillaCard from '../components/Villacard'

// Import gambar villa
import villa1 from '../assets/villa/villa1.jpg'
import villa2 from '../assets/villa/villa2.jpg'
import villa3 from '../assets/villa/villa3.jpg'
import villa4 from '../assets/villa/villa4.jpg'
import villa5 from '../assets/villa/villa5.jpg'
import villa6 from '../assets/villa/villa6.avif'
import villa7 from '../assets/villa/villa7.webp'
import villa8 from '../assets/villa/villa8.jpg'

//import villa suggestion
import vila1 from '../assets/viges/vila1.jpg'
import vila2 from '../assets/viges/vila2.jpg'
import vila3 from '../assets/viges/vila3.webp'

// Data villa
const recommendedVillas = [
  {
    id: '1',
    name: 'Villa Kencana Lembang',
    image: villa1,
    price: 'Rp2.500.000/hari',
    location: 'Lembang, Bandung',
  },
  {
    id: '2',
    name: 'Villa Alam Sentosa',
    image: villa2,
    price: 'Rp3.200.000/hari',
    location: 'Puncak, Bogor',
  },
  {
    id: '3',
    name: 'Villa Kayu Manis',
    image: villa3,
    price: 'Rp4.000.000/hari',
    location: 'Imogiri, Jogja',
  },
  {
    id: '4',
    name: 'Villa Pantai Nirwana',
    image: villa4,
    price: 'Rp5.100.000/hari',
    location: 'Jimbaran, Bali',
  },
  {
    id: '5',
    name: 'Villa Pelangi Asri',
    image: villa5,
    price: 'Rp2.800.000/hari',
    location: 'Kandangan, Surabaya',
  },
  {
    id: '6',
    name: 'Villa Bukit Indah',
    image: villa6,
    price: 'Rp3.750.000/hari',
    location: 'Lembang, Bandung',
  },
  {
    id: '7',
    name: 'Villa Citra Garden',
    image: villa7,
    price: 'Rp3.900.000/hari',
    location: 'Pematangdjohar, Medan',
  },
  {
    id: '8',
    name: 'Villa Bukit Pandan',
    image: villa8,
    price: 'Rp3.450.000/hari',
    location: 'Djomblang, Semarang',
  },
  {
    id: '9',
    name: 'Villa Gunung View',
    image: vila1,
    price: 'Rp2.900.000/hari',
    location: 'Cisarua, Bogor',
  },
  {
    id: '10',
    name: 'Villa Lavender',
    image: vila2,
    price: 'Rp3.400.000/hari',
    location: 'Lembang, Bandung',
  },
  {
    id: '11',
    name: 'Villa Seaside',
    image: vila3,
    price: 'Rp3.900.000/hari',
    location: 'Sanur, Bali',
  },
]

// Hook untuk ambil query dari URL
function useQuery() {
  return new URLSearchParams(useLocation().search)
}

export default function SearchResults() {
  const query = useQuery()
  const keyword = query.get('q')?.toLowerCase() || ''

  // Filter villa berdasarkan nama atau lokasi yang mengandung keyword
  const filteredVillas = recommendedVillas.filter(
    (villa) =>
      villa.name.toLowerCase().includes(keyword) ||
      villa.location.toLowerCase().includes(keyword)
  )

  return (
    <section className="bg-[#f7f9fa] px-4 py-20 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Hasil pencarian untuk: <span className="text-blue-600">"{keyword}"</span>
      </h1>

      {filteredVillas.length === 0 ? (
        <p className="text-gray-600">Tidak ada hasil ditemukan.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredVillas.map((villa) => (
            <VillaCard key={villa.id} {...villa} />
          ))}
        </div>
      )}
    </section>
  )
}
