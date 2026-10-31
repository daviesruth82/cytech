import { notFound } from "next/navigation";
import { getProduct, products } from "../../lib/product";
import ProductDetails from "../../details/productDetails";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return <ProductDetails product={product} />;
}
