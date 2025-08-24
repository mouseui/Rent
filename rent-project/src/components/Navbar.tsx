import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa'
import { IoMdClose } from 'react-icons/io'
import { IoArrowBack } from 'react-icons/io5'

import logo from '../assets/logo/logo.png'
import avatar from '../assets/logo/gans.jpg'
import cameraIcon from '../assets/logo/solar--camera-bold.svg'

export default function Navbar() {
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showChatPanel, setShowChatPanel] = useState(false)
  const [activeRoom, setActiveRoom] = useState(false)

  const userMenuRef = useRef<HTMLDivElement>(null)


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) setShowUserMenu(false)
    }

    window.addEventListener('click', handleClickOutside)
    return () => window.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full h-16 bg-[#2196f3] text-white z-50 shadow">
        <div className="max-w-7xl mx-auto px-4 h-full flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-8 sm:h-10 object-contain" />
            <span className="text-xl font-bold">SewaAja.com</span>
          </Link>

          {/* Menu kanan */}
          <div className="flex items-center gap-6 text-sm sm:text-base">

            {/* Favorit */}
            <Link to="/unit" className="hover:text-gray-200">Unit</Link>

            {/* Chat Button */}
            <button onClick={() => setShowChatPanel(true)} className="hover:text-gray-200">
              Chat
            </button>

            {/* User Icon */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="hover:text-[#EEEEEE]"
              >
                <FaUserCircle size={24} />
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-32 bg-white text-black rounded shadow-md z-50 animate-dropdown">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-[#F5F5F5]">Profil</Link>
                  <Link to="#" className="block px-4 py-2 hover:bg-[#F5F5F5]">Keluar</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Chat Sidebar */}
      <div className={`
        fixed top-16 right-0 h-[calc(100vh-4rem)] w-80 bg-white shadow-lg z-50 
        transform transition-transform duration-300 rounded-l-lg overflow-hidden
        ${showChatPanel ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between bg-[#2196f3] text-white px-4 py-3">
          {activeRoom ? (
            <>
              <button onClick={() => setActiveRoom(false)} className="mr-2">
                <IoArrowBack size={20} />
              </button>
              <div className="flex items-center gap-2 flex-1">
                <img src={avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
                <span className="font-semibold text-sm">Villa Kencana Tipe C</span>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-bold text-lg">Chat</h2>
              <button onClick={() => setShowChatPanel(false)}>
                <IoMdClose size={22} />
              </button>
            </>
          )}
        </div>

        {/* Body */}
        <div className="h-[calc(100%-3.5rem)] flex flex-col justify-between">
          {!activeRoom ? (
            // Chat Preview
            <div
              className="p-4 flex items-start gap-3 cursor-pointer hover:bg-[#FAFAFA]"
              onClick={() => setActiveRoom(true)}
            >
              <img src={avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-black">Villa Kencana Tipe C</span>
                <span className="text-xs text-gray-500">Open kak...</span>
              </div>
            </div>
          ) : (
            // Chat Room
            <div className="flex flex-col justify-between h-full">
              <div className="p-4 space-y-3 flex-1 overflow-y-auto">
                <div className="text-sm text-white bg-[#2196f3] px-3 py-2 rounded-lg w-fit ml-auto">
                  Open kah kak?
                  <div className="text-[10px] text-white text-right mt-1">12.37</div>
                </div>
                <div className="text-sm text-white bg-[#2196f3] px-3 py-2 rounded-lg w-fit">
                  Open kak...
                  <div className="text-[10px] text-white mt-1">12.37</div>
                </div>
              </div>

              {/* Input Section */}
              <div className="bg-white p-3">
                <div className="flex items-center bg-[#2196f3] rounded-full px-3 py-2">
                  {/* Kamera Icon */}
                  <div className="bg-white rounded-full p-1.5 w-8 h-8 flex items-center justify-center mr-2">
                    <img src={cameraIcon} alt="Camera" className="w-4 h-4" />
                  </div>

                  {/* Input Teks */}
                  <input
                    type="text"
                    placeholder="Ketik pesan"
                    className="flex-1 bg-transparent text-white placeholder-white text-sm outline-none"
                  />

                  {/* Kirim Button */}
                  <div className="bg-white rounded-full p-1.5 w-8 h-8 flex items-center justify-center ml-2 cursor-pointer">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#2196f3"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                    >
                      <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}