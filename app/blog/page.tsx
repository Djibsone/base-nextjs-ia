// app/blog/page.tsx — ISR toutes les heures

import Link from "next/link";

// Liste d'articles qui se met à jour régulièrement
export const revalidate = 3600

type Post = { id: number; title: string; slug: string; date: string }

async function fetchPosts(): Promise<Post[]> {
  // En production → fetch depuis un CMS ou BDD
  return [
    { id: 1, title: 'Introduction à Next.js', slug: 'intro-nextjs', date: '2025-01-01' },
    { id: 2, title: 'Comprendre le Cache', slug: 'comprendre-cache', date: '2025-01-15' },
    { id: 3, title: 'Déployer sur Vercel', slug: 'deployer-vercel', date: '2025-02-01' },
  ]
}

export default async function BlogPage() {
  const posts = await fetchPosts()

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/blog/${post.slug}`}
              className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
            >
              <h2 className="font-semibold text-gray-900">{post.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{post.date}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}