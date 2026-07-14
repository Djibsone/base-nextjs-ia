"use client";

// Ce composant représente UNE seule tâche
// Il reçoit les données et les handlers — il ne modifie rien lui-même
// Principe : les données descendent (props), les actions remontent (callbacks)

import type { Task } from "@/app/todos/page";

type TodoItemProps = {
  task: Task;
  onToggle: (id: number) => void; // callback pour cocher/décocher
  onDelete: (id: number) => void; // callback pour supprimer
};

export default function TodoItem({ task, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          // On appelle onToggle avec l'id — le parent gère la mise à jour du state
          onChange={() => onToggle(task.id)}
          className="w-4 h-4 cursor-pointer accent-blue-500"
        />
        <span
          className={`text-sm ${
            // Style barré si la tâche est complétée
            task.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {task.label}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        // On appelle onDelete avec l'id — le parent retire la tâche du state
        className="text-red-400 hover:text-red-600 text-sm transition-colors"
      >
        Supprimer
      </button>
    </li>
  );
}
