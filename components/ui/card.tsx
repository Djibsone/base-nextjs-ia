type CardProps = {
  children: React.ReactNode;
  variant?: "default" | "bordered" | "elevated";
  padding?: "sm" | "md" | "lg";
  className?: string;
};

const variantStyles = {
  default: "bg-white",
  bordered: "bg-white border border-gray-200",
  elevated: "bg-white shadow-md",
};

const paddingStyles = {
  sm: "p-3",
  md: "p-6",
  lg: "p-10",
};

export default function Card({
  children,
  variant = "default",
  padding = "md",
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-lg
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
