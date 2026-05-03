import { readFileSync } from "fs";
import path from "path";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import type { Product } from "@/types/product";

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  let product: Product | null = null;
  try {
    const filePath = path.join(process.cwd(), "data/products.json");
    const data = readFileSync(filePath, "utf-8");
    const products: Product[] = JSON.parse(data);
    product = products.find((p) => p.slug === params.slug) ?? null;
  } catch {}

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
