type AlertVariant = "info" | "success" | "warning" | "error";

// Record garantit que chaque variante est couverte
const alertStyles: Record<AlertVariant, string> = {
  info: "bg-blue-50 text-blue-800 border-blue-200",
  success: "bg-green-50 text-green-800 border-green-200",
  warning: "bg-orange-50 text-orange-800 border-orange-200",
  error: "bg-red-50 text-red-800 border-red-200",
};

// Sous-composant titre — exporté en interne uniquement
function AlertTitle({ children }: { children: React.ReactNode }) {
  return <p className="font-semibold text-sm mb-1">{children}</p>;
}

// Sous-composant description — exporté en interne uniquement
function AlertDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-sm opacity-90">{children}</p>;
}

type AlertProps = {
  children: React.ReactNode;
  variant?: AlertVariant;
};

function Alert({ children, variant = "info" }: AlertProps) {
  return (
    <div className={`border rounded-lg p-4 my-2 ${alertStyles[variant]}`}>
      {children}
    </div>
  );
}

// Attachement des sous-composants — c'est le cœur du pattern Compound Component
// Alert.Title et Alert.Description sont accessibles depuis l'extérieur
Alert.Title = AlertTitle;
Alert.Description = AlertDescription;

export default Alert;
