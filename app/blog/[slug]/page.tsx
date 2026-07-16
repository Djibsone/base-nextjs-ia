// app/blog/[slug]/page.tsx — SSG + ISR
// Pages générées au build, revalidées toutes les 24h

import { notFound } from "next/navigation";

export const revalidate = 86400; // 24 heures

type Post = {
  slug: string;
  title: string;
  content: string;
  date: string;
};

const posts: Post[] = [
  {
    slug: "intro-nextjs",
    title: "Introduction à Next.js",
    content:
      "Next.js est un framework React qui simplifie le développement web moderne...",
    date: "2025-01-01",
  },
  {
    slug: "comprendre-cache",
    title: "Comprendre le Cache",
    content: "Le cache est essentiel pour des applications performantes...",
    date: "2025-01-15",
  },
];

// Génère les pages statiquement au build
export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <article className="max-w-2xl mx-auto p-8">
      <p className="text-sm text-gray-500 mb-2">{post.date}</p>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">{post.title}</h1>
      <div className="prose text-gray-700 leading-relaxed">{post.content}</div>
    </article>
  );
}
