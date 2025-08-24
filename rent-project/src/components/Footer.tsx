import { FaInstagram, FaFacebook } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

export default function Footer() {
  return (
    <footer className="bg-[#2196f3] text-white pt-10 pb-4 text-sm">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* Kiri */}
        <div>
          <h3 className="text-lg font-bold mb-3">SewaInAja.com</h3>
          <p className="leading-relaxed">
            Sewainaja.com adalah platform sewa hunian yang memudahkan kamu mencari villa di berbagai kota di Indonesia. 
            Lewat fitur pencarian cepat, foto lengkap, semuanya jadi simpel dan praktis.
            Sewainaja.com, pokoknya tempat sewa villa yang gampang!
          </p>
        </div>

        {/* Tengah (Kosong atau bisa diisi menu nanti) */}
        <div></div>

        {/* Kanan */}
        <div>
          <h4 className="text-lg font-bold mb-3">Hubungi Kami</h4>
          <p className="mb-1">📧 cs@sewainaja.com</p>
          <p className="mb-3">📞 +62 123-4567-8910</p>
          <div className="flex gap-4 text-xl mt-4">
            <a href="https://www.instagram.com/sewaaja" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram className="hover:text-white/80 transition-colors" />
            </a>
            <a href="https://www.facebook.com/sewaaja" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebook className="hover:text-white/80 transition-colors" />
            </a>
            <a href="https://x.com/sewaaja" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <FaXTwitter className="hover:text-white/80 transition-colors" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 border-t border-white/50 pt-3 text-center text-xs sm:text-sm">
        Copyright © 2025 SewainAja.com All rights reserved.
      </div>
    </footer>
  )
}
