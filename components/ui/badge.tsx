type BadgeStatus = "active" | "completed" | "paused";

const statusStyles: Record<BadgeStatus, string> = {
  active: "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-600",
  paused: "bg-orange-100 text-orange-600",
};

const statusLabels: Record<BadgeStatus, string> = {
  active: "Actif",
  completed: "Terminé",
  paused: "En pause",
};

export default function Badge({ status }: { status: BadgeStatus }) {
  return (
    <span
      className={`text-xs font-medium px-2 py-1 rounded-full ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
