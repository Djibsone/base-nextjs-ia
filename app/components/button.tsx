"use client";

type ButtonProps = {
    label: string;
    variant: "primary" | "secondary";
    onAction: () => void;
};

export default function Button({ label, variant, onAction }: ButtonProps) {
  const styleVariant =
    variant === "primary" ? "bg-blue-600 text-white" : "bg-gray-600 text-white";
  return (
    <button
      onClick={onAction}
      className={`px-4 py-2 rounded font-medium ${styleVariant} cursor-pointer`}
    >
      {label}
    </button>
  );
}
