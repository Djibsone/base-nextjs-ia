type CardVariant = "default" | "bordered" | "elevated";

const variantStyles: Record<CardVariant, string> = {
  default: "bg-white",
  bordered: "bg-white border border-gray-200",
  elevated: "bg-white shadow-md",
};

type CardProps = {
  children: React.ReactNode;
  header?: React.ReactNode; // slot optionnel — n'apparaît pas si absent
  footer?: React.ReactNode; // slot optionnel — n'apparaît pas si absent
  variant?: CardVariant;
};

export default function Card({
  children,
  header,
  footer,
  variant = "bordered",
}: CardProps) {
  return (
    <div
      className={`rounded-lg overflow-hidden my-2 ${variantStyles[variant]}`}
    >
      {/* Le header ne s'affiche que si la prop est fournie */}
      {header && (
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          {header}
        </div>
      )}

      {/* Corps principal de la carte */}
      <div className="p-6">{children}</div>

      {/* Le footer ne s'affiche que si la prop est fournie */}
      {footer && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
}
