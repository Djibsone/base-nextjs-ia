import Link from "next/link";

// app/not-found.tsx — page 404 globale
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-6xl font-bold text-gray-300">404</h1>
      <p className="text-xl text-gray-600 mt-4">Page introuvable</p>
      <Link href="/" className="mt-6 text-blue-600 underline">
        {"Retour à l'accueil"}
      </Link>
    </div>
  );
}
