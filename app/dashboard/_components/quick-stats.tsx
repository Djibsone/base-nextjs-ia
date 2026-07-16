// Server Component — chargement rapide (500ms)
// Chaque composant gère son propre fetch — c'est ce qui permet le Streaming

async function getStats() {
  // Simule un fetch rapide (statistiques simples)
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { projects: 12, tasks: 48, completed: 35 };
}

export default async function QuickStats() {
  const stats = await getStats();

  return (
    <div className="grid grid-cols-3 gap-4">
      <StatCard label="Projets" value={stats.projects} color="blue" />
      <StatCard label="Tâches" value={stats.tasks} color="gray" />
      <StatCard label="Complétées" value={stats.completed} color="green" />
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: "blue" | "gray" | "green";
}) {
  const colorStyles = {
    blue: "border-blue-200 text-blue-600",
    gray: "border-gray-200 text-gray-600",
    green: "border-green-200 text-green-600",
  };

  return (
    <div className={`bg-white border rounded-lg p-4 ${colorStyles[color]}`}>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
