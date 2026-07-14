// Un seul type pour toutes les variantes et tailles — centralisé en haut du fichier
type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

// Record garantit que chaque variante a bien un style défini
const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-blue-500 hover:bg-blue-600 text-white",
  secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
  danger: "bg-red-500 hover:bg-red-600 text-white",
  // ghost = transparent avec juste une bordure
  ghost: "bg-transparent border border-gray-300 hover:bg-gray-50 text-gray-700",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

export default function Button({
  label,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  onClick,
}: ButtonProps) {
  // Un bouton en état isLoading est forcément désactivé aussi
  const isDisabled = disabled || isLoading;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`
        rounded-md font-medium transition-colors
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {/* Affiche "Chargement..." si isLoading, sinon le label normal */}
      {isLoading ? "Chargement..." : label}
    </button>
  );
}
