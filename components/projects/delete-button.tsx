"use client";

// Client Component isolé — contient uniquement la logique interactive
// ProjectCard reste propre, sans 'use client'

type DeleteButtonProps = {
  projectId: number;
  projectName: string;
};

export default function DeleteButton({
  projectId,
  projectName,
}: DeleteButtonProps) {
  const handleDelete = () => {
    // Confirmation avant suppression — bonne pratique UX
    const confirmed = window.confirm(`Supprimer le projet "${projectName}" ?`);

    if (confirmed) {
      // En production → appel API ou Server Action
      // On verra ça au Chapitre 14 avec les Route Handlers
      console.log(`Projet ${projectId} supprimé`);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors cursor-pointer"
    >
      Supprimer
    </button>
  );
}
