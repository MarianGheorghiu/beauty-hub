"use client";
import { Search, User, Heart, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <nav className="fixed top-4 left-4 right-4 lg:left-[276px] lg:right-6 z-50 transition-all">
      {/* Containerul Navbar - acum se aliniază cu Hero și produsele */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-4 md:px-6 py-3 shadow-[0_8px_32px_0_rgba(31,38,135,0.3)] flex items-center justify-between gap-4">
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-white hover:text-rose-300 transition-colors p-1 cursor-pointer"
          >
            <Menu size={24} />
          </button>
          <Link
            href="/"
            className="text-xl md:text-2xl font-black text-white tracking-tighter italic drop-shadow-md"
          >
            Beauty<span className="text-rose-400">Hub</span>
          </Link>
        </div>

        {/* Search Bar - Stil eMAG + Buton Clear */}
        <div className="hidden md:flex flex-1 max-w-xl relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 group-focus-within:text-white transition-colors">
            <Search size={18} />
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Caută parfumul sau brandul preferat..."
            className="w-full bg-white/10 border border-white/20 rounded-full py-2 px-10 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all shadow-inner text-sm"
          />

          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white cursor-pointer p-0.5 rounded-full hover:bg-white/10 transition-all"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-3 md:gap-5 shrink-0">
          <button className="md:hidden text-white hover:text-rose-300 cursor-pointer">
            <Search size={22} />
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link
                href="/favorite"
                className="text-white hover:text-rose-300 transition-colors relative cursor-pointer"
              >
                <Heart size={20} />
                <span className="absolute -top-2 -right-2 bg-rose-500 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                  3
                </span>
              </Link>
              <Link
                href="/cos"
                className="text-white hover:text-rose-300 transition-colors cursor-pointer"
              >
                <ShoppingCart size={20} />
              </Link>
              <Link
                href="/cont"
                className="flex items-center gap-2 text-white hover:text-rose-300 transition-colors cursor-pointer bg-white/10 px-3 py-1.5 rounded-full border border-white/10"
              >
                <User size={18} />
                <span className="text-xs font-semibold hidden sm:inline">
                  Cont
                </span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3 text-sm font-semibold">
              <button
                onClick={() => setIsLoggedIn(true)}
                className="hidden sm:block text-white hover:text-rose-300 transition-colors cursor-pointer"
              >
                Logare
              </button>
              <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full hover:bg-white hover:text-rose-600 transition-all shadow-sm cursor-pointer">
                Înregistrare
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
