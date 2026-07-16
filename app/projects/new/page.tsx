// app/projects/new/page.tsx — Client Component pour useActionState
"use client";

import { useActionState } from "react";
import { createProject, type ActionState } from "@/app/actions/project-actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

export default function NewProjectPage() {
  // useActionState gère l'état de la Server Action
  // state → résultat de la dernière exécution
  // formAction → fonction à passer à action={}
  // isPending → true pendant l'exécution
  const [state, formAction, isPending] = useActionState(
    createProject,
    initialState,
  );

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Nouveau projet</h1>

      {/* Message de succès */}
      {state.success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nom du projet
          </label>
          <input
            name="name"
            type="text"
            className={`w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              state.errors?.name ? "border-red-400" : "border-gray-300"
            }`}
          />
          {/* Message d'erreur du champ */}
          {state.errors?.name && (
            <p className="text-red-500 text-xs mt-1">{state.errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            rows={3}
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Bouton désactivé pendant l'exécution */}
        <button
          type="submit"
          disabled={isPending}
          className={`w-full font-medium py-2 rounded-md transition-colors text-white ${
            isPending
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
          }`}
        >
          {isPending ? "Création en cours..." : "Créer le projet"}
        </button>
      </form>
    </div>
  );
}
