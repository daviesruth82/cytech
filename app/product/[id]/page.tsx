
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProductById } from "../../services/productService";
import ProductDetails from "../../details/productDetails";

async function ProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let product;

  try {
    product = await getProductById(id);
  } catch (error) {
    console.error("Failed to fetch product:", error);
    notFound();
  }

  if (!product) notFound();

  return <ProductDetails product={product} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading product...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
