import { notFound } from "next/navigation";

// ISR — revalidation toutes les 24h
export const revalidate = 86400;

type Article = {
  id: number;
  name: string;
  slug: string;
  price: number;
  content: string;
  date: string;
};

// Données centralisées — un seul endroit
const articles: Article[] = [
  {
    id: 1,
    name: "MacBook Pro",
    price: 2499,
    slug: "macbook-pro",
    content: "Laptop professionnel haut de gamme, idéal pour les développeurs.",
    date: "2025-01-15",
  },
  {
    id: 2,
    name: "Dell XPS",
    price: 1899,
    slug: "dell-xps",
    content: "Laptop performant avec un excellent rapport qualité-prix.",
    date: "2025-01-20",
  },
  {
    id: 3,
    name: "Samsung Galaxy",
    price: 1000,
    slug: "samsung-galaxy",
    content: "Téléphone Android premium avec un écran AMOLED.",
    date: "2025-01-25",
  },
  {
    id: 4,
    name: "iPhone 14",
    price: 999,
    slug: "iphone-14",
    content: "Téléphone Apple avec puce A15 Bionic.",
    date: "2025-01-30",
  },
  {
    id: 5,
    name: "Android Pixel",
    price: 888,
    slug: "android-pixel",
    content: "Téléphone Google avec la meilleure expérience Android.",
    date: "2025-02-05",
  },
];

// Fetch ciblé par slug — pas de chargement de toute la liste
async function fetchPostBySlug(slug: string): Promise<Article | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return articles.find((p) => p.slug === slug) ?? null;
}

// Génère les pages statiquement au build pour tous les slugs connus
export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

// Métadonnées dynamiques — titre différent par article
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  return {
    title: post ? `${post.name} — Mon Blog` : "Article introuvable",
    description: post?.content ?? "",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="max-w-2xl mx-auto p-8">
      <p className="text-sm text-gray-500 mb-2">{post.date}</p>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">{post.name}</h1>
      <p className="text-2xl font-semibold text-blue-600 mb-4">
        {post.price.toLocaleString("fr-FR")} €
      </p>
      <div className="prose text-gray-700 leading-relaxed">{post.content}</div>
      <p className="text-xs text-gray-400 mt-8 border-t pt-4">
        Mode de rendu : ISR — revalidation toutes les 24h
      </p>
    </article>
  );
}
