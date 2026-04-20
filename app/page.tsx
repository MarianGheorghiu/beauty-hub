"use client";
import { useState } from "react";
import Navbar from "@/app/src/components/Navbar";
import Sidebar from "@/app/src/components/Sidebar";
import ProductCard from "@/app/src/components/ProductCard";
import { mockProducts } from "@/app/src/data/mockProducts";

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-r from-[#6f0000] to-[#200122] text-white relative overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

      <div className="pt-28 pb-10 px-4 lg:pl-[288px] lg:pr-6 transition-all duration-300">
        <header className="mb-8">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-500/20 blur-[80px] rounded-full pointer-events-none"></div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-2 drop-shadow-xl tracking-tight">
              Descoperă{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-white">
                esența
              </span>{" "}
              frumuseții.
            </h1>
            <p className="text-sm md:text-base text-white/80 font-light max-w-xl drop-shadow-md">
              Cele mai dorite parfumuri și produse de skin-care, comparate
              instant.
            </p>
          </div>
        </header>

        <section className="max-w-[1400px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-white drop-shadow-lg tracking-wide">
              Recomandări pentru tine
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {/* Dublăm produsele doar ca să vedem grid-ul plin pentru design */}
            {mockProducts.map((product) => (
              <ProductCard key={`${product.id}-copy`} product={product} />
            ))}
            {mockProducts.map((product) => (
              <ProductCard key={`${product.id}-copy-2`} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
