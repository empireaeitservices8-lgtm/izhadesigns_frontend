import { Suspense } from "react";
import ProductDetailView from "@/components/ProductDetailView";
import { PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

async function ProductDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductDetailView productId={id} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FAF1E4] py-20 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#B20947] border-t-transparent" />
          <p className="mt-3 text-[14px] text-[#6f6565]">Loading piece details...</p>
        </div>
      }
    >
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}

