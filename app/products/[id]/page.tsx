// app/products/[id]/page.tsx
import AddToCartButton from "@/components/add-to-cart-button";
import QuantitySelector from "@/components/quantity-selector";

async function getProduct(id: string) {
  // Simulation d'un fetch base de données
  return {
    id,
    name: "MacBook Pro",
    price: 2499,
    description: "Laptop professionnel",
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="max-w-4xl mx-auto p-8">
      {/* Server Components — pas de JS envoyé au navigateur */}
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="text-2xl font-semibold mt-4">{product.price} €</p>

      {/* Client Components — isolés et minimaux */}
      <div className="flex items-center gap-4 mt-6">
        <QuantitySelector />
        <AddToCartButton productId={product.id} productName={product.name} />
      </div>
    </div>
  );
}
