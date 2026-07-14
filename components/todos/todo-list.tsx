// Pas de 'use client' ici — ce composant ne fait que de l'affichage
// Il reçoit des données et des fonctions, il ne gère pas de state propre
// En réalité Next.js va le traiter comme client car son parent l'est,
// mais la bonne habitude est de ne mettre 'use client' que là où c'est nécessaire

import TodoItem from "./todo-item";
import type { Task } from "@/app/todos/page";

type TodoListProps = {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TodoList({ tasks, onToggle, onDelete }: TodoListProps) {
  // Cas où la liste est vide — toujours gérer ce cas en production
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm py-8">
        Aucune tâche pour le moment. Ajoutez-en une !
      </p>
    );
  }

  return (
    <ul>
      {tasks.map((task) => (
        // La key va ici — sur le composant retourné directement par .map()
        <TodoItem
          key={task.id}
          task={task} // on passe la tâche complète, pas propriété par propriété
          onToggle={onToggle} // on transmet les handlers reçus du parent
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
