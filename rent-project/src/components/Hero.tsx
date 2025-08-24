import { FaSearch } from 'react-icons/fa'
import hero from '../assets/images/hero.jpg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const [keyword, setKeyword] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (keyword.trim() !== '') {
      navigate(`/search?q=${encodeURIComponent(keyword)}`)
    }
  }

  return (
    <section
      className="relative h-[480px] bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Overlay gelap */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Konten */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug mb-3">
          Butuh Villa Untuk Liburan?
        </h1>
        <p className="text-lg sm:text-xl font-medium mb-6">
          Semuanya Ada! Sewa Aja Disini <br /> Ga Ribet, Simpel, Lengkap
        </p>

        {/* Search bar */}
        <div className="bg-white rounded-full flex items-center w-full max-w-xl shadow-md overflow-hidden">
          <div className="pl-4 text-[#9E9E9E]">

          </div>
          <input
            type="text"
            placeholder="Masukkan lokasi / nama / fasilitas"
            className="w-full px-4 py-2 text-sm text-[#424242] focus:outline-none"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch()
            }}
          />
          <button
            onClick={handleSearch}
            className="bg-[#2196f3] text-white text-sm px-6 py-2 h-full hover:bg-[#1976D2] transition"
          >
            <FaSearch />
          </button>
        </div>
      </div>
    </section>
  )
}
