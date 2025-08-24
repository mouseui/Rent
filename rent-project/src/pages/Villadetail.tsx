import { FaBed, FaBath, FaUsers, FaBuilding, FaStar } from 'react-icons/fa'
import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import VillaSuggestion, { suggestedVillaIds } from '../components/VillaSuggestion'
import villa1 from '../assets/villa/villa1.jpg'
import villa2 from '../assets/villa/villa2.jpg'
import villa3 from '../assets/villa/villa3.jpg'
import villa4 from '../assets/villa/villa4.jpg'
import villa5 from '../assets/villa/villa5.jpg'
import villa6 from '../assets/villa/villa6.avif'
import villa7 from '../assets/villa/villa7.webp'
import villa8 from '../assets/villa/villa8.jpg'
import vila1 from '../assets/viges/vila1.jpg'
import vila2 from '../assets/viges/vila2.jpg'
import vila3 from '../assets/viges/vila3.webp'

// Type untuk data villa
type Villa = {
  id: string
  owner: string
  name: string
  image: string
  location: string
  price: string
  description: string
  indoorFacilities: string[]
  outdoorFacilities: string[]
  specs: {
    bedrooms: number
    bathrooms: number
    capacity: number
    floors: number
  }
  rating: number
}

const villaData: Villa[] = [
  {
    id: '1',
    owner: 'Bambang Pratama',
    name: 'Villa Kencana Lembang',
    image: villa1,
    location: 'Lembang, Bandung',
    price: 'Rp2.500.000/hari',
    description: 'Villa bergaya minimalis dengan taman asri dan udara pegunungan yang sejuk.',
    indoorFacilities: ['2 Kamar Tidur', 'WiFi', 'Smart TV', 'Dapur'],
    outdoorFacilities: ['Halaman Luas', 'Parkir', 'Taman'],
    specs: { bedrooms: 2, bathrooms: 3, capacity: 10, floors: 1 },
    rating: 4.5
  },
  {
    id: '2',
    owner: 'Andi Wijaya',
    name: 'Villa Alam Sentosa',
    image: villa2,
    location: 'Puncak, Bogor',
    price: 'Rp3.200.000/hari',
    description: 'Villa klasik di Puncak dengan kolam renang dan pemandangan lembah.',
    indoorFacilities: ['3 Kamar Tidur', 'Dapur', 'Perapian', 'WiFi'],
    outdoorFacilities: ['Kolam Renang', 'BBQ', 'Gazebo', 'Taman'],
    specs: { bedrooms: 3, bathrooms: 4, capacity: 18, floors: 2 },
    rating: 4.7
  },
  {
    id: '3',
    owner: 'Dimas Herlambang',
    name: 'Villa Kayu Manis',
    image: villa3,
    location: 'Imogiri, Jogja',
    price: 'Rp4.000.000/hari',
    description: 'Villa berbahan kayu alami, dikelilingi sawah dan kebun tropis.',
    indoorFacilities: ['3 Kamar Tidur', 'Teras Kayu', 'Dapur Tradisional'],
    outdoorFacilities: ['Taman', 'Kolam Ikan', 'Area Santai'],
    specs: { bedrooms: 3, bathrooms: 3, capacity: 10, floors: 1 },
    rating: 4.6
  },
  {
    id: '4',
    owner: 'Pak Dodi Sutrisno',
    name: 'Villa Nirwana',
    image: villa4,
    location: 'Jimbaran, Bali',
    price: 'Rp5.100.000/hari',
    description: 'Villa mewah cocok untuk bulan madu.',
    indoorFacilities: ['3 Kamar Tidur', 'AC', 'Smart TV', 'Jacuzzi'],
    outdoorFacilities: ['Kolam Renang', 'Private Beach', 'Balkon'],
    specs: { bedrooms: 3, bathrooms: 3, capacity: 15, floors: 2 },
    rating: 4.8
  },
  {
    id: '5',
    owner: 'Ibrahim Setiawan',
    name: 'Villa Pelangi Asri',
    image: villa5,
    location: 'Kandangan, Surabaya',
    price: 'Rp2.800.000/hari',
    description: 'Villa nyaman dekat pusat kota dengan nuansa tropis.',
    indoorFacilities: ['2 Kamar Tidur', 'WiFi', 'Dapur', 'TV'],
    outdoorFacilities: ['Teras', 'Taman Mini', 'Carport'],
    specs: { bedrooms: 5, bathrooms: 4, capacity: 15, floors: 2 },
    rating: 4.4
  },
  {
    id: '6',
    owner: 'Danang Prasetyo',
    name: 'Villa Bukit Indah',
    image: villa6,
    location: 'Lembang, Bandung',
    price: 'Rp3.750.000/hari',
    description: 'Villa di dataran tinggi Lembang, ideal untuk keluarga dan acara kecil.',
    indoorFacilities: ['3 Kamar Tidur', 'Smart TV', 'Ruang Keluarga'],
    outdoorFacilities: ['Kolam Renang', 'Parkir Luas', 'View Gunung'],
    specs: { bedrooms: 4, bathrooms: 3, capacity: 20, floors: 2 },
    rating: 4.9
  },
  {
    id: '7',
    owner: 'Pak Budi',
    name: 'Villa Citra Garden',
    image: villa7,
    location: 'Pematangdjohar, Medan',
    price: 'Rp3.900.000/hari',
    description: 'Villa dengan kebun dan gazebo, cocok untuk acara outdoor.',
    indoorFacilities: ['2 Kamar Tidur', 'WiFi', 'Dapur'],
    outdoorFacilities: ['Gazebo', 'Area BBQ', 'Taman Luas'],
    specs: { bedrooms: 3, bathrooms: 3, capacity: 15, floors: 2 },
    rating: 4.3
  },
  {
    id: '8',
    owner: 'Teh Sinta',
    name: 'Villa Bukit Pandan',
    image: villa8,
    location: 'Djomblang, Semarang',
    price: 'Rp3.450.000/hari',
    description: 'Villa modern dengan balkon dan view kota dari ketinggian.',
    indoorFacilities: ['3 Kamar Tidur', 'Balkon', 'Dapur Lengkap'],
    outdoorFacilities: ['View Kota', 'Taman Kecil', 'Area Duduk'],
    specs: { bedrooms: 4, bathrooms: 4, capacity: 25, floors: 2 },
    rating: 4.2
  },
  {
    id: '9',
    owner: 'Sari Mulyani',
    name: 'Villa Gunung View',
    image: vila1,
    location: 'Cisarua, Bogor',
    price: 'Rp2.900.000/hari',
    description: 'Villa dengan pemandangan gunung yang memukau, cocok untuk relaksasi keluarga.',
    indoorFacilities: ['2 Kamar Tidur', 'WiFi', 'Dapur', 'Pemanas Air'],
    outdoorFacilities: ['Teras Gunung', 'Parkir', 'Taman Belakang'],
    specs: { bedrooms: 2, bathrooms: 1, capacity: 6, floors: 1 },
    rating: 4.5
  },
  {
    id: '10',
    owner: 'Rani Salsabila',
    name: 'Villa Lavender',
    image: vila2,
    location: 'Lembang, Bandung',
    price: 'Rp3.400.000/hari',
    description: 'Villa bernuansa lavender dengan interior hangat dan nyaman.',
    indoorFacilities: ['3 Kamar Tidur', 'Perapian', 'Dapur Modern', 'Smart TV'],
    outdoorFacilities: ['Taman Bunga', 'Gazebo', 'BBQ'],
    specs: { bedrooms: 3, bathrooms: 2, capacity: 10, floors: 2 },
    rating: 4.7
  },
  {
    id: '11',
    owner: 'Komang Dharma',
    name: 'Villa Seaside',
    image: vila3,
    location: 'Sanur, Bali',
    price: 'Rp3.900.000/hari',
    description: 'Villa pinggir laut dengan akses langsung ke pantai dan sunset indah.',
    indoorFacilities: ['2 Kamar Tidur', 'AC', 'WiFi', 'Bathtub'],
    outdoorFacilities: ['Pantai Pribadi', 'Kolam Renang', 'Tempat Bersantai'],
    specs: { bedrooms: 2, bathrooms: 2, capacity: 5, floors: 1 },
    rating: 4.8
  }
]

export default function VillaDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [villa, setVilla] = useState<Villa | null>(null)

  useEffect(() => {
    const found = villaData.find((v) => v.id === id)
    setVilla(found || null)
  }, [id])

  if (!villa) return <p className="text-center py-20">Villa tidak ditemukan.</p>

  return (
    <div className="bg-[#f7f9fa] max-w-6xl mx-auto px-4 pt-32 pb-16">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="relative w-full lg:w-2/3">
          <img src={villa.image} alt={villa.name} className="w-full h-auto rounded-xl shadow mb-4" />
          <div className="absolute top-3 right-3 bg-white/80 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 shadow">
            <FaStar className="text-yellow-400 text-sm" />
            <span className="text-sm font-medium text-gray-800">{villa.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="w-full lg:w-1/3 space-y-4">
          <h1 className="text-2xl font-bold text-blue-900">{villa.name}</h1>
          <p className="text-gray-600 text-sm">{villa.location}</p>
          <p className="text-xl font-semibold text-blue-700">{villa.price}</p>

          <div className="text-lg">
            <p className="font-semibold">{villa.owner}</p>
            <p className="text-gray-600">Pemilik villa</p>
            <p className="text-gray-600 text-sm">{villa.location}</p>
          </div>

          <button
            onClick={() => navigate(`/sewa/${villa.id}`)}
            className="bg-[#40ae61] hover:bg-[#1bb047] text-white w-full py-2 rounded-lg font-semibold"
          >
            AJUKAN SEWA
          </button>

          <div className="border border-blue-300 rounded-lg p-4 text-sm bg-blue-50">
            <p className="font-semibold mb-2">Spesifikasi Properti :</p>
            <ul className="space-y-2 text-gray-700">
              <li className='flex items-center gap-2'>
                <FaBed className='text-[#2196f3]' /> {villa.specs.bedrooms} Kamar Tidur
              </li>
              <li className='flex items-center gap-2'>
                <FaBath className='text-[#2196f3]' /> {villa.specs.bathrooms} Kamar Mandi
              </li>
              <li className='flex items-center gap-2'>
                <FaUsers className='text-[#2196f3]' /> {villa.specs.capacity} Kapasitas
              </li>
              <li className='flex items-center gap-2'>
                <FaBuilding className='text-[#2196f3]' /> {villa.specs.floors} Lantai
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Deskripsi</h2>
          <p className="text-gray-700 text-lg">{villa.description}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Fasilitas di Dalam Villa :</h2>
          <ul className="list-disc ml-5 text-gray-700 text-lg space-y-1">
            {villa.indoorFacilities.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Fasilitas di Luar Villa :</h2>
          <ul className="list-disc ml-5 text-gray-700 text-lg space-y-1">
            {villa.outdoorFacilities.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Ketentuan pengajuan sewa</h2>
          <p className="text-lg text-gray-700">
            Bisa bayar DP (uang muka) dulu. Biaya DP adalah 25% dari biaya yang dipilih.
          </p>
        </div>
      </div>

      {!suggestedVillaIds.includes(villa.id) && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Kamu Mungkin Menyukainya</h2>
          <VillaSuggestion excludeId={villa.id} />
        </div>
      )}
    </div>
  )
}
