// components/add-to-cart-button.tsx
"use client";

import { useState } from "react";

type Props = {
  productId: string;
  productName: string;
};

export default function AddToCartButton({ productId, productName }: Props) {
    const [isAdded, setIsAdded] = useState(false);
    const [isDisabled, setIsDisabled] = useState(false);

  const handleClick = () => {
    // Logique d'ajout au panier
      setIsAdded(true);
      setIsDisabled(true);
      setTimeout(() => {
        setIsAdded(false);
        setIsDisabled(false);
      }, 2000);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-6 py-3 rounded-lg font-medium transition-colors ${
        isAdded || isDisabled
          ? "bg-green-500 text-white cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
      }`}
    >
      {isAdded || isDisabled ? "✓ Ajouté !" : "Ajouter au panier"}
    </button>
  );
}
