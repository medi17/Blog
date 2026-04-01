import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about our company and mission',
}

export default function AboutPage() {
  return (
    <div className="container-custom py-12 px-3">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <div className="prose prose-lg">
          <p>
            We're a passionate team dedicated to building amazing web experiences.
            Our mission is to create fast, accessible, and user-friendly applications
            using modern web technologies.
          </p>
          <h2>Our Story</h2>
          <p>
            Founded in 2024, we set out to create a platform that demonstrates
            the power of Next.js and the App Router. Our goal is to provide a
            solid foundation for building full-stack applications.
          </p>
          <h2>Our Values</h2>
          <ul>
            <li>Quality first - we never compromise on quality</li>
            <li>User experience - our users are at the center of everything</li>
            <li>Innovation - we embrace new technologies and best practices</li>
            <li>Community - we believe in sharing knowledge and giving back</li>
          </ul>
        </div>
      </div>
    </div>
  )
}