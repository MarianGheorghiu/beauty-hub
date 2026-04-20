import Link from "next/link";
import { getLowestPrice } from "@/app/src/data/mockProducts";

export default function ProductCard({ product }: { product: any }) {
  const lowestPrice = getLowestPrice(product.affiliateLinks);

  return (
    <Link
      href={`/produs/${product.id}`}
      className="group block relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Imagine mult mai mică pe înălțime (h-36 pe mobil, h-40 pe restul) */}
      <div className="h-36 sm:h-40 w-full overflow-hidden bg-white/5">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-500 mix-blend-overlay"
        />
      </div>

      {/* Padding redus și texte mai mici pentru a fi compact */}
      <div className="p-3 text-white">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
          {product.category}
        </span>
        <h3 className="mt-1 text-sm font-medium leading-tight truncate drop-shadow-md">
          {product.name}
        </h3>
        <p className="text-[11px] text-white/60 drop-shadow-sm mt-0.5">
          {product.brand}
        </p>

        <div className="mt-2 pt-2 border-t border-white/20 flex items-center justify-between">
          <span className="text-[10px] text-white/70">De la</span>
          <span className="text-base font-bold drop-shadow-md">
            {lowestPrice} lei
          </span>
        </div>
      </div>
    </Link>
  );
}
