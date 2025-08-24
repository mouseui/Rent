import { Link } from 'react-router-dom'
import { FaStar } from 'react-icons/fa'

interface VillaCardProps {
  id: string
  name: string
  image: string
  price: string
  location: string
  rating?: number // optional rating
}

export default function VillaCard({ id, name, image, price, location, rating = 4.5 }: VillaCardProps) {
  return (
    <Link
      to={`/villa/${id}`}
      className="relative bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition duration-300"
    >
      <div className="relative">
        <img src={image} alt={name} className="w-full h-40 object-cover" />

        {/* ⭐ Rating di pojok kanan bawah gambar */}
        <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 shadow">
          <FaStar className="text-yellow-400 text-xs" />
          <span className="text-sm text-gray-800 font-medium">{rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-blue-800">{name}</h3>
        <p className="text-sm text-gray-500">{location}</p>
        <p className="mt-1 text-blue-700 font-bold">{price}</p>
      </div>
    </Link>
  )
}
