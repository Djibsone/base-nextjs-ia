// Page statique pure — SSG par défaut
// Pas besoin de 'force-static' ni de directive Dynamic

// Export d'objet direct pour métadonnées statiques
export const metadata = {
  title: "À propos — Mon App",
  description: "Ceci est une application Next.js.",
  openGraph: {
    title: "À propos — Mon App",
    description: "Ceci est une application Next.js.",
    images: [
      {
        url: "https://nextjs.org/static/images/twitter-card.png",
        width: 1200,
        height: 675,
        alt: "Next.js",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">À propos</h1>
      <p className="text-lg text-gray-700">
        Ceci est une application Next.js construite pendant une formation
        complète.
      </p>
      <p className="text-lg font-semibold mt-4 text-gray-800">
        J&apos;apprends Next.js pour construire des applications web rapides et
        modernes. Cet apprentissage est assisté par l&apos;IA et des exemples
        pratiques.
      </p>
      {/* Note discrète du mode de rendu — utile pendant l'apprentissage */}
      <p className="text-xs text-gray-400 mt-8 border-t pt-4">
        Mode de rendu : SSG — généré au build, servi depuis le cache
      </p>
    </div>
  );
}
