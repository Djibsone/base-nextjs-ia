"use client";

// Ce composant gère uniquement la saisie d'une nouvelle tâche
// Il ne connaît pas le state global — il reçoit juste une fonction à appeler

import { useRef } from "react";

type TodoFormProps = {
  // Fonction reçue depuis le parent pour ajouter une tâche
  // Le composant ne sait pas ce qui se passe après — il délègue au parent
  onAddTask: (label: string) => void;
};

export default function TodoForm({ onAddTask }: TodoFormProps) {
  // useRef pour accéder à l'input et le réinitialiser après soumission
  // On n'utilise pas useState ici car on n'a pas besoin de re-render à chaque frappe
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // Empêche le rechargement de la page — comportement par défaut d'un formulaire HTML
    e.preventDefault();

    // Récupération de la valeur et nettoyage des espaces inutiles
    const label = inputRef.current?.value.trim() ?? "";

    // Validation — on n'ajoute pas une tâche vide
    if (!label) return;

    // On appelle la fonction du parent avec le label
    // Ce composant n'a aucune idée de ce que le parent fait avec cette valeur
    onAddTask(label);

    // Réinitialisation de l'input après soumission
    if (inputRef.current) {
      inputRef.current.value = "";
      // On remet le focus sur l'input pour une saisie rapide en série
      inputRef.current.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        ref={inputRef}
        type="text"
        placeholder="Nouvelle tâche..."
        className="flex-1 p-2 rounded-md border border-gray-300 focus:outline-none focus:border-blue-400"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 rounded-md transition-colors"
      >
        Ajouter
      </button>
    </form>
  );
}
