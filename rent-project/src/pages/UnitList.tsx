import { useState } from 'react'
import { FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import bgimage from '../assets/images/bgunit.png'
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


import { Link } from 'react-router-dom'

const lokasiList = ['Bandung', 'Bogor', 'Jogja', 'Bali', 'Surabaya', 'Medan', 'Semarang']

const fasilitasList = ['AC', 'Bathtub', 'Tempat Tidur Bayi', 'Pemanas Ruangan', 'Hairdryer']

const allVillas = [
    {
        id: '1',
        image: villa1,
        name: 'Villa Kencana Lembang',
        location: 'Bandung',
        rating: 4.5,
        price: 2500000,
        fasilitas: ['AC', 'Hairdryer']
    },
    {
        id: '2',
        image: villa2,
        name: 'Villa Alam Sentosa',
        location: 'Bogor',
        rating: 4.7,
        price: 3200000,
        fasilitas: ['Bathtub']
    },
    {
        id: '3',
        image: villa3,
        name: 'Villa Kayu Manis',
        location: 'Jogja',
        rating: 4.6,
        price: 4000000,
        fasilitas: ['Pemanas Ruangan']
    },
    {
        id: '4',
        image: villa4,
        name: 'Villa Nirwana',
        location: 'Bali',
        rating: 4.8,
        price: 5100000,
        fasilitas: ['AC', 'Bathtub']
    },
    {
        id: '5',
        image: villa5,
        name: 'Villa Pelangi Asri',
        location: 'Surabaya',
        rating: 4.4,
        price: 2800000,
        fasilitas: ['AC']
    },
    {
        id: '6',
        image: villa6,
        name: 'Villa Bukit Indah',
        location: 'Bandung',
        rating: 4.9,
        price: 3750000,
        fasilitas: ['Pemanas Ruangan']
    },
    {
        id: '7',
        image: villa7,
        name: 'Villa Citra Garden',
        location: 'Medan',
        rating: 4.3,
        price: 3900000,
        fasilitas: ['AC']
    },
    {
        id: '8',
        image: villa8,
        name: 'Villa Bukit Pandan',
        location: 'Semarang',
        rating: 4.2,
        price: 3450000,
        fasilitas: ['Tempat Tidur Bayi']
    },
    {
        id: '9',
        image: vila1,
        name: 'Villa Gunung View',
        location: 'Bogor',
        rating: 4.5,
        price: 2900000,
        fasilitas: ['Pemanas Ruangan']
    },
    {
        id: '10',
        image: vila2,
        name: 'Villa Lavender',
        location: 'Bandung',
        rating: 4.7,
        price: 3400000,
        fasilitas: ['AC', 'Bathtub']
    },
    {
        id: '11',
        image: vila3,
        name: 'Villa Seaside',
        location: 'Bali',
        rating: 4.8,
        price: 3900000,
        fasilitas: ['AC', 'Bathtub']
    }
]

export default function UnitList() {
    const [lokasi, setLokasi] = useState('Bandung')
    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [selectedStar, setSelectedStar] = useState<number | null>(null)
    const [selectedFasilitas, setSelectedFasilitas] = useState<string[]>([])

    const handleStarSelect = (star: number) => {
        setSelectedStar(prev => (prev === star ? null : star))
    }

    const handleFasilitasToggle = (item: string) => {
        setSelectedFasilitas((prev) =>
            prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
        )
    }

    const filteredVillas = allVillas.filter((villa) => {
        const matchLocation = villa.location === lokasi

        const min = parseInt(minPrice)
        const max = parseInt(maxPrice)

        const matchMinPrice = !minPrice || (!isNaN(min) && villa.price >= min)
        const matchMaxPrice = !maxPrice || (!isNaN(max) && villa.price <= max)

        const matchStar = !selectedStar || Math.floor(villa.rating) === selectedStar
        const matchFasilitas = selectedFasilitas.every((f) => villa.fasilitas.includes(f))

        return matchLocation && matchMinPrice && matchMaxPrice && matchStar && matchFasilitas
    })

    return (
        <div className="bg-gray-50 min-h-screen">
            <div
                className="relative h-[480px] bg-cover bg-center flex items-center justify-center text-white text-center"
                style={{ backgroundImage: `url(${bgimage})` }}>
                <div className="p-6 rounded-lg">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">Butuh Villa Untuk Liburan?</h1>
                    <p className="text-lg sm:text-xl mb-6 font-semibold">Semua Villa Ada! Sewa Aja Disini <br />Ga Ribet, Simpel, Lengkap</p>
                </div>
            </div>

            {/* Filter bar dengan lokasi dropdown */}
            <div className="relative z-10">
                <div className="max-w-xs mx-auto px-4">
                    <div className="-mt-12">
                        <div className="bg-white rounded-xl shadow-xl p-4 flex justify-center items-center gap-4 transition-all duration-300">
                            <label className="text-gray-700 font-medium text-lg">Pilih Lokasi:</label>
                            <select
                                value={lokasi}
                                onChange={(e) => setLokasi(e.target.value)}
                                className="border border-gray-300 rounded-lg px-4 py-2 text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                {lokasiList.map((city) => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>


            <div className="max-w-6xl mx-auto px-4 py-16 flex gap-6">
                <aside className="w-64 hidden lg:block">
                    <div className="bg-white p-4 rounded shadow space-y-6">
                        <div>
                            <h2 className="font-semibold mb-2">Rentang Harga</h2>
                            <input
                                type="number"
                                placeholder="IDR 0"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                className="border p-1 rounded w-full mb-2"
                            />
                            <input
                                type="number"
                                placeholder="IDR 50.000.000"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                className="border p-1 rounded w-full"
                            />
                        </div>

                        <div>
                            <h2 className="font-semibold mb-2">Bintang</h2>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <label key={star} className="flex items-center gap-2 text-sm mb-1">
                                    <input
                                        type="checkbox"
                                        checked={selectedStar === star}
                                        onChange={() => handleStarSelect(star)}
                                    />
                                    <span className="flex items-center">
                                        {star}
                                        <FaStar className="ml-1 text-yellow-400" />
                                    </span>
                                </label>
                            ))}
                        </div>

                        <div>
                            <h2 className="font-semibold mb-2">Fasilitas Kamar</h2>
                            {fasilitasList.map((item) => (
                                <label key={item} className="flex items-center gap-2 text-sm mb-1">
                                    <input
                                        type="checkbox"
                                        checked={selectedFasilitas.includes(item)}
                                        onChange={() => handleFasilitasToggle(item)}
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                <main className="flex-1 space-y-6">
                    {filteredVillas.map((villa) => (
                        <div key={villa.id} className="bg-white rounded-lg shadow flex flex-col md:flex-row gap-4 p-4">
                            <img
                                src={villa.image}
                                alt={villa.name}
                                className="w-full md:w-48 h-40 object-cover rounded"
                            />
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-bold">{villa.name}</h3>
                                    <span className="text-sm text-gray-500">(ID {villa.id})</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                                    <FaMapMarkerAlt className="text-blue-500" />
                                    {villa.location}
                                </div>
                                <div className="flex items-center gap-1 text-yellow-400 text-sm mb-2">
                                    <FaStar />
                                    <span className="text-black font-semibold">{villa.rating}</span>
                                </div>
                                <div className="text-red-600 font-bold text-lg">
                                    Rp {villa.price.toLocaleString('id-ID')} <span className="text-sm font-normal text-gray-600">/malam</span>
                                </div>
                            </div>
                            <div className="flex justify-end items-end md:items-center">
                                <Link
                                    to={`/villa/${villa.id}`}
                                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded"
                                >
                                    Pilih
                                </Link>
                            </div>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    )
}
