/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import avatarImage from '../assets/logo/keren.jpg'

export default function Profile() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    nama: '',
    jenisKelamin: '',
    tanggalLahir: '',
    pekerjaan: '',
    instansi: '',
    kotaAsal: '',
    status: '',
    pendidikan: '',
    kontakDarurat: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    const isLoggedIn = true // Ganti dengan cek login sebenarnya
    if (!isLoggedIn) navigate('/login')
  }, [navigate])

  return (
    <div className="bg-[#f7f9fa] pt-24 px-4 max-w-3xl mx-auto">
      <div className="bg-white border rounded-xl shadow p-6">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden">
            <img src={avatarImage} alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Form Fields */}
        <form className="space-y-4">
          {[
            { label: 'Nama Lengkap', name: 'nama', placeholder: 'Nama' },
            { label: 'Jenis Kelamin', name: 'jenisKelamin', placeholder: 'Pilih jenis kelamin' },
            { label: 'Tanggal Lahir', name: 'tanggalLahir', placeholder: 'Masukan Tanggal Lahir' },
            { label: 'Pekerjaan', name: 'pekerjaan', placeholder: 'Masukan Pekerjaan' },
            { label: 'Nama Instansi', name: 'instansi', placeholder: 'Nama instansi' },
            { label: 'Kota Asal', name: 'kotaAsal', placeholder: 'Pilih kota asal' },
            { label: 'Status', name: 'status', placeholder: 'Pilih status' },
            { label: 'Pendidikan Terakhir', name: 'pendidikan', placeholder: 'Pendidikan terakhir' },
            { label: 'Nomor Kontak Darurat', name: 'kontakDarurat', placeholder: '+62 xxxx xxxx' }
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={(form as any)[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full px-4 py-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {['jenisKelamin', 'tanggalLahir', 'pekerjaan'].includes(field.name) && (
                <p className="text-xs text-red-500 mt-1">Wajib diisi</p>
              )}
            </div>
          ))}
        </form>
      </div>

      {/* Tombol Aksi di bawah kiri */}
      <div className="flex justify-start gap-3 mt-4 mb-12">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded hover:bg-red-600"
        >
          BATAL
        </button>
        <button
          onClick={() => alert('Data berhasil disimpan')}
          className="px-4 py-2 text-sm font-semibold bg-green-500 text-white rounded hover:bg-green-600"
        >
          SIMPAN
        </button>
      </div>
    </div>
  )
}
