// Mock data - replace with actual data source (CMS, database, MDX files)
export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  date: string
  author: string
  category: string
}

const posts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with Next.js App Router',
    slug: 'getting-started-with-nextjs-app-router',
    excerpt: 'Learn how to use the new App Router features in Next.js',
    content: `
      <p>The App Router is a new paradigm in Next.js that provides powerful features for building modern web applications.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li>Server Components</li>
        <li>Nested Routes and Layouts</li>
        <li>Loading and Error States</li>
        <li>Data Fetching</li>
      </ul>
      
      <p>With the App Router, you can build more efficient and scalable applications.</p>
    `,
    date: '2024-01-15',
    author: 'John Doe',
    category: 'Next.js',
  },
  {
    id: '2',
    title: 'Understanding Server and Client Components',
    slug: 'understanding-server-client-components',
    excerpt: 'A deep dive into React Server Components in Next.js',
    content: `
      <p>React Server Components (RSC) represent a new way to build React applications.</p>
      
      <h2>Server Components</h2>
      <p>Server Components render on the server and send HTML to the client. They can access databases and file systems directly.</p>
      
      <h2>Client Components</h2>
      <p>Client Components render in the browser and can use hooks, event handlers, and browser APIs.</p>
    `,
    date: '2024-01-10',
    author: 'Jane Smith',
    category: 'React',
  },
  {
    id: '3',
    title: 'Building a Dashboard with Next.js',
    slug: 'building-dashboard-with-nextjs',
    excerpt: 'Learn how to create protected routes and layouts',
    content: `
      <p>Dashboards require authentication, nested layouts, and data visualization.</p>
      
      <h2>Route Groups</h2>
      <p>Use route groups to organize your routes without affecting the URL structure.</p>
      
      <h2>Authentication</h2>
      <p>Protect routes using middleware and server components.</p>
    `,
    date: '2024-01-05',
    author: 'Mike Johnson',
    category: 'Dashboard',
  },
]

export async function getAllPosts(): Promise<Post[]> {
  await new Promise(resolve => setTimeout(resolve, 0))
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  await new Promise(resolve => setTimeout(resolve, 0))
  return posts.find(post => post.slug === slug)
}

export async function getAllSlugs(): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 0))
  return posts.map(post => post.slug)
}