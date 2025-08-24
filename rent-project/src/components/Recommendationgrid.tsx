import VillaCard from './Villacard'
import villa1 from '../assets/villa/villa1.jpg'
import villa2 from '../assets/villa/villa2.jpg'
import villa3 from '../assets/villa/villa3.jpg'
import villa4 from '../assets/villa/villa4.jpg'
import villa5 from '../assets/villa/villa5.jpg'
import villa6 from '../assets/villa/villa6.avif'
import villa7 from '../assets/villa/villa7.webp'
import villa8 from '../assets/villa/villa8.jpg'

const recommendedVillas = [
  {
    id: '1',
    name: 'Villa Kencana Lembang',
    image: villa1,
    price: 'Rp2.500.000/hari',
    location: 'Lembang, Bandung',
    rating: 4.5
  },
  {
    id: '2',
    name: 'Villa Alam Sentosa',
    image: villa2,
    price: 'Rp3.200.000/hari',
    location: 'Puncak, Bogor',
    rating: 4.7
  },
  {
    id: '3',
    name: 'Villa Kayu Manis',
    image: villa3,
    price: 'Rp4.000.000/hari',
    location: 'Imogiri, Jogja',
    rating: 4.6
  },
  {
    id: '4',
    name: 'Villa Pantai Nirwana',
    image: villa4,
    price: 'Rp5.100.000/hari',
    location: 'Jimbaran, Bali',
    rating: 4.8
  },
  {
    id: '5',
    name: 'Villa Pelangi Asri',
    image: villa5,
    price: 'Rp2.800.000/hari',
    location: 'Kandangan, Surabaya',
    rating: 4.4
  },
  {
    id: '6',
    name: 'Villa Bukit Indah',
    image: villa6,
    price: 'Rp3.750.000/hari',
    location: 'Lembang, Bandung',
    rating: 4.9
  },
  {
    id: '7',
    name: 'Villa Citra Garden',
    image: villa7,
    price: 'Rp3.900.000/hari',
    location: 'Pematangdjohar, Medan',
    rating: 4.3
  },
  {
    id: '8',
    name: 'Villa Bukit Pandan',
    image: villa8,
    price: 'Rp3.450.000/hari',
    location: 'Djomblang, Semarang',
    rating: 4.2
  },
]


export default function RecommendationGrid() {
  return (
    <section id="recommended" className="bg-[#f7f9fa] px-4 py-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recommendedVillas.map((villa) => (
          <VillaCard key={villa.id} {...villa} />
        ))}
      </div>
    </section>
  )
}
