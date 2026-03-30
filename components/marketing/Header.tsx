'use client'

import { BookHeart } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Nunito } from 'next/font/google'
 
const logoFont = Nunito({
  subsets: ['latin'],
})

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className='px-5'>
      <nav className="container-custom">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-colorOne flex justify-center items-center">
            <BookHeart size={16}/> <span className={logoFont.className}>Blogie</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-300 hover:text-colorOne">
              Home
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-colorOne">
              About
            </Link>
            <Link href="/blog" className="text-gray-300 hover:text-colorOne">
              Blog
            </Link>
            <Link href="/pricing" className="text-gray-300 hover:text-colorOne">
              Pricing
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-colorOne">
              Contact
            </Link>
          </div>

          <Link
            href="/dashboard"
            className="hidden md:block px-4 py-2 bg-colorOne text-white rounded-lg hover:bg-forHover"
          >
            Dashboard
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            Menu
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 hover:text-colorOne">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-colorOne">
                About
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-colorOne">
                Blog
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-colorOne">
                Pricing
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-colorOne">
                Contact
              </Link>
              <Link
                href="/dashboard"
                className="px-4 py-2 bg-colorOne text-white rounded-lg text-center hover:bg-blue-950"
              >
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}