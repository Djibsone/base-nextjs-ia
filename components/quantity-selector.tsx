// components/quantity-selector.tsx
"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  const increment = () => {
    if (quantity < 100) {
      setQuantity((prev) => prev + 1);
    }
  };
  const decrement = () => {
    if (quantity > 0) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        // onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
        onClick={decrement}
        className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
      >
        −
      </button>
      <span className="w-8 text-center font-medium">{quantity}</span>
      <button
        // onClick={() => setQuantity((prev) => prev + 1)}
        onClick={increment}
        className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
      >
        +
      </button>
    </div>
  );
}
