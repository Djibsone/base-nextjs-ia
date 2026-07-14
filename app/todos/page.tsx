"use client";

// La directive 'use client' est obligatoire ici car on utilise useState
// Ce composant est le "cerveau" — il détient le state et le passe aux enfants

import { useState, useEffect } from "react";
import TodoForm from "@/components/todos/todo-form";
import TodoList from "@/components/todos/todo-list";

// Définition du type Task — centralisé ici pour être partagé avec les enfants
// En production, ce type irait dans un fichier types/index.ts
export type Task = {
  id: number;
  label: string;
  completed: boolean;
};

// Données initiales qui simulent ce qu'on recevrait d'une base de données
const initialTasks: Task[] = [
  { id: 1, label: "Apprendre Next.js", completed: false },
  { id: 2, label: "Comprendre useState", completed: true },
  { id: 3, label: "Faire l'exercice du Chapitre 6", completed: false },
];

export default function TodosPage() {
  // Le state central — toutes les tâches vivent ici
  // Les composants enfants reçoivent les données et les fonctions via les props
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Calcul dérivé du state — pas besoin d'un state séparé pour ça
  const remainingCount = tasks.filter((task) => !task.completed).length;

  // useEffect pour mettre à jour le titre de l'onglet à chaque changement
  useEffect(() => {
    document.title = `${remainingCount} tâche(s) restante(s) — Mon App`;
  }, [remainingCount]); // se déclenche uniquement quand remainingCount change

  // Ajouter une tâche — reçoit le label depuis TodoForm
  const handleAddTask = (label: string) => {
    const newTask: Task = {
      // Date.now() génère un id unique basé sur le timestamp
      // En production, l'id viendrait de la base de données
      id: Date.now(),
      label,
      completed: false,
    };
    // On crée un nouveau tableau — on ne modifie jamais le state directement
    setTasks((prev) => [...prev, newTask]);
  };

  // Basculer l'état completed d'une tâche
  const handleToggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        // Si c'est la tâche concernée, on inverse completed
        // Sinon, on retourne la tâche sans modification
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Supprimer une tâche par son id
  const handleDeleteTask = (id: number) => {
    // filter retourne un nouveau tableau sans la tâche supprimée
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className="bg-gray-100 flex justify-center items-center min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2">
          Gestionnaire de tâches
        </h1>

        {/* Compteur affiché en temps réel */}
        <p className="text-center text-sm text-gray-500 mb-6">
          {remainingCount} tâche(s) restante(s)
        </p>

        {/* On passe handleAddTask comme prop — TodoForm ne connaît pas le state */}
        <TodoForm onAddTask={handleAddTask} />

        {/* On passe les données ET les handlers — TodoList ne modifie rien directement */}
        <TodoList
          tasks={tasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </main>
  );
}
