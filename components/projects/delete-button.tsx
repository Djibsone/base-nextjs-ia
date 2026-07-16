"use client";

import { useTransition } from "react";
import { deleteProject } from "@/app/actions/project-actions";

type DeleteButtonProps = {
  projectId: number; // ← number, pas string
  projectName: string;
};

export default function DeleteButton({
  projectId,
  projectName,
}: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmed = window.confirm(`Supprimer le projet "${projectName}" ?`);
    if (!confirmed) return;

    startTransition(async () => {
      await deleteProject(projectId); // ← pas de .toString()
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className={`px-3 py-1 text-sm rounded-md text-white transition-colors ${
        isPending
          ? "bg-red-300 cursor-not-allowed"
          : "bg-red-500 hover:bg-red-600 cursor-pointer"
      }`}
    >
      {isPending ? "Suppression..." : "Supprimer"}
    </button>
  );
}
