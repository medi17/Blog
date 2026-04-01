import { ChartSpline, NotebookPen, Rocket } from 'lucide-react'
import Link from 'next/link'
import '../globals.css'

export default function HomePage() {
  return (
    <div className="container-custom py-12">
      <section className="text-center py-20">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">
          Write. Share. <span className='text-colorOne'>Inspire.</span>
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Built with Next.js App Router, featuring a blog and dashboard
        </p>
        <div className="md:space-x-4 flex flex-col md:flex-row gap-4 px-5 justify-center">
          <Link
            href="/blog"
            className="px-6 py-3 bg-colorOne text-white rounded-lg hover:bg-forHover transition"
          >
            Read Blog
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 border-2 border-colorOne text-colorOne rounded-lg transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:px-4">
          <div className="text-center p-6 bg-gray-900 rounded-2xl">
            <div className="text-4xl mb-4 flex justify-center"><Rocket /></div>
            <h3 className="text-xl font-semibold mb-2">Fast & Optimized</h3>
            <p className="text-gray-600">
              Built with performance in mind using Next.js
            </p>
          </div>
          <div className="text-center p-6 bg-gray-900 rounded-2xl">
            <div className="text-4xl mb-4 flex justify-center"><NotebookPen /></div>
            <h3 className="text-xl font-semibold mb-2">Blog Platform</h3>
            <p className="text-gray-600">
              Dynamic blog posts with MDX support
            </p>
          </div>
          <div className="text-center p-6 bg-gray-900 rounded-2xl">
            <div className="text-4xl mb-4 flex justify-center"><ChartSpline /></div>
            <h3 className="text-xl font-semibold mb-2">Dashboard</h3>
            <p className="text-gray-600">
              Protected admin area with nested layouts
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}