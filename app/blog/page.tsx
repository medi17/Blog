import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import Header from '@/components/marketing/Header'
import Footer from '@/components/marketing/Footer'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read our latest articles and tutorials',
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <div className="container-custom">
      <Header/>
      <div className="text-center py-12 mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Blog</h1>
        <p className="text-xl text-gray-600">
          Latest articles, tutorials, and news
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12 px-10">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-gray-900 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="p-6">
              <div className="text-sm text-colorOne mb-2">{post.category}</div>
              <h2 className="text-xl font-semibold mb-2">
                <Link href={`/blog/${post.slug}`} className="hover:text-colorOne">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{post.author}</span>
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-block mt-4 text-colorOne hover:text-forHover font-medium"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <Footer/>
    </div>
  )
}