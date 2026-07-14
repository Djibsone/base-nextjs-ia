export default function Button({
  label,
  variant,
}: {
  label: string;
  variant: "primary" | "secondary";
}) {
  const styleVariant =
    variant === "primary" ? "bg-blue-600 text-white" : "bg-gray-600 text-white";
  return (
    <button
      className={`px-4 py-2 rounded font-medium ${styleVariant} cursor-pointer`}
    >
      {label}
    </button>
  );
}
