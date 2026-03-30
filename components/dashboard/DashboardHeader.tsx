'use client'

import { useState } from 'react'

export default function DashboardHeader() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-gray-900 text-white shadow-sm">
      <div className="px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Welcome back!</h1>
        
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 focus:outline-none"
          >
            <div className="w-8 h-8 bg-colorOne rounded-full flex items-center justify-center text-white">
              U
            </div>
            <span className="text-white">username</span>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-colorOne rounded-md shadow-lg z-10">
              <a
                href="#"
                className="block px-4 py-2 text-sm text-gray-100 hover:bg-colorOne rounded-t-md"
              >
                Profile
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-sm text-gray-100 hover:bg-colorOne"
              >
                Settings
              </a>
              <a
                href="/"
                className="block px-4 py-2 text-sm text-red-600 hover:bg-colorOne rounded-b-md"
              >
                Sign Out
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}