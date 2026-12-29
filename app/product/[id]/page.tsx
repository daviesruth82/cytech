import { notFound } from "next/navigation";
import { getProductById } from "../../services/productService";
import ProductDetails from "../../details/productDetails";

export default async function ProductPage({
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