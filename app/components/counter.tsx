"use client";
import { useState } from "react";
import Button from "./button";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < 100) {
      setCount((prv) => prv + 1);
    }
  };
  const decrement = () => {
    if (count > 0) {
      setCount((prv) => prv - 1);
    }
  };

  return (
    <div>
      <Button label="Incrémenter" variant="primary" onAction={increment} />
      <p>Le compteur est à {count} %</p>
      <Button label="Décrémenter" variant="secondary" onAction={decrement} />
    </div>
  );
}
