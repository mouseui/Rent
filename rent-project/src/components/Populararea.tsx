import bandungimage from '../assets/kota/bandung.jpg'
import jakartaimage from '../assets/kota/jakarta.jpg'
import surabayaimage from '../assets/kota/surabaya.jpg'
import semarangimage from '../assets/kota/semarang.jpg'
import baliimage from '../assets/kota/bali.jpg'
import jogjaimage from '../assets/kota/jogja.jpg'
import medanimage from '../assets/kota/medan.png'
import malangimage from '../assets/kota/malang.jpg'

const popularAreas = [
  {
    id: '1',
    name: 'Bandung',
    image: bandungimage,
  },
  {
    id: '2',
    name: 'Jakarta',
    image: jakartaimage,
  },
  {
    id: '3',
    name: 'Surabaya',
    image: surabayaimage,
  },
  {
    id: '4',
    name: 'Semarang',
    image: semarangimage,
  },
  {
    id: '5',
    name: 'Denpasar',
    image: baliimage,
  },
  {
    id: '6',
    name: 'Jogja',
    image: jogjaimage,
  },
  {
    id: '7',
    name: 'Medan',
    image: medanimage,
  },
  {
    id: '8',
    name: 'Malang',
    image: malangimage,
  },
]

export default function PopularArea() {
  return (
    <section id="popular" className="bg-[#f7f9fa] px-4 py-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {popularAreas.map((area) => (
          <div
            key={area.id}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
          >
            <img
              src={area.image}
              alt={area.name}
              className="w-full h-32 object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <p className="text-white font-semibold text-lg">{area.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
