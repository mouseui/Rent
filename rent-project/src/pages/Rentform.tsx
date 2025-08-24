import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function RentForm() {
  useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    checkin: '',
    checkout: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form data:', form)
    alert('Pengajuan sewa berhasil dikirim!')
    navigate('/')
  }

  return (
    <div className="bg-[#f7f9fa] max-w-xl mx-auto px-4 py-30">
      <h1 className="text-2xl font-bold mb-6 text-blue-800">Form Pengajuan Sewa</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Nama Lengkap"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Nomor HP / WhatsApp"
          value={form.phone}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
          required
        />
        <input
          type="date"
          name="checkin"
          value={form.checkin}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
          required
        />
        <input
          type="date"
          name="checkout"
          value={form.checkout}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
          required
        />

        <div className="flex justify-between mt-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-700 text-white rounded hover:bg-blue-800"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  )
}
