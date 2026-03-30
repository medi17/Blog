'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Rocket, Settings } from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Rocket  },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-8">Dashboard</h2>
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href

            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? 'bg-colorOne text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
                >
                <span><Icon className="w-5 h-5" /></span>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}