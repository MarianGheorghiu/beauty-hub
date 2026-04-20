"use client";
import { X, ChevronRight, Sparkles } from "lucide-react";
import { categories } from "@/app/src/data/categories";

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Overlay pe mobil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[40] lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar-ul redus la w-64 pentru a fi compact și elegant */}
      <aside
        className={`fixed top-4 left-2 bottom-4 w-64 z-[45] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.3)] transform transition-transform duration-300 ease-in-out flex flex-col 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0`}
      >
        {/* Padding redus de la p-6 la p-4 pentru a economisi spațiu */}
        <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-6 text-white lg:hidden">
            <span className="text-lg font-black tracking-tighter italic">
              Meniu
            </span>
            <button
              onClick={onClose}
              className="hover:text-rose-400 bg-white/10 p-1.5 rounded-full backdrop-blur-md cursor-pointer transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 mb-6 text-white">
            <Sparkles className="text-rose-400" size={18} />
            <h2 className="text-sm font-bold tracking-wide uppercase">
              Categorii
            </h2>
          </div>

          <nav className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <h3 className="text-rose-300 font-extrabold uppercase text-[11px] tracking-widest px-2 drop-shadow-sm">
                  {cat.name}
                </h3>

                <div className="space-y-0.5">
                  {cat.brands.map((brand) => (
                    <div key={brand.name} className="group">
                      <button className="w-full flex items-center justify-between p-2 rounded-xl text-white hover:bg-white/20 transition-all text-sm font-semibold cursor-pointer shadow-sm">
                        {brand.name}
                        <ChevronRight
                          size={16}
                          className="opacity-50 group-hover:opacity-100 transition-opacity"
                        />
                      </button>

                      {/* Sub-categorii mai compacte */}
                      <div className="ml-3 border-l-2 border-white/20 space-y-0.5 mt-0.5 pl-1.5">
                        {brand.examples.map((ex) => (
                          <button
                            key={ex}
                            onClick={onClose}
                            className="block w-full text-left p-1.5 text-[13px] text-white hover:text-white hover:bg-white/20 rounded-lg transition-colors cursor-pointer font-medium"
                          >
                            {ex}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
