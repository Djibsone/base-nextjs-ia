// Server Component — chargement lent (3000ms)
// Simule un service de notifications avec traitement complexe

type Notification = {
  id: number;
  message: string;
  type: "info" | "warning" | "success";
};

const typeStyles: Record<Notification["type"], string> = {
  info: "bg-blue-50 text-blue-800 border-blue-200",
  warning: "bg-orange-50 text-orange-800 border-orange-200",
  success: "bg-green-50 text-green-800 border-green-200",
};

async function fetchNotifications(): Promise<Notification[]> {
  // Simule un service lent (algorithme de personnalisation)
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return [
    { id: 1, message: "Votre projet MacBook Pro est actif.", type: "success" },
    {
      id: 2,
      message: "Le projet Dell XPS est en pause depuis 3 jours.",
      type: "warning",
    },
    { id: 3, message: "2 nouvelles tâches ont été assignées.", type: "info" },
  ];
}

export default async function Notifications() {
  const notifications = await fetchNotifications();

  return (
    <ul className="space-y-2">
      {notifications.map((notif) => (
        <li
          key={notif.id}
          className={`p-3 border rounded-lg text-sm ${typeStyles[notif.type]}`}
        >
          {notif.message}
        </li>
      ))}
    </ul>
  );
}
