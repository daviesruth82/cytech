import ProductCard from "./productcard";
import { products } from "../lib/product";

export default function Product() {
  return (
    <section className="w-full min-h-[500px] bg-white font-sans flex justify-center items-center py-4">
      <div className="w-[95%] bg-white flex flex-wrap justify-center gap-4 p-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}