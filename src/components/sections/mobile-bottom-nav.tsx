"use client";

import React from "react";
import { Home, Search, Heart, Bell, User } from "lucide-react";

const MobileBottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E0E0E0] flex md:hidden">
        <Link
          href="/"
          className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#20263E] hover:text-[var(--color-link)] transition-colors"
        >
          <Home size={22} />
          <span className="text-[10px] font-medium">Start</span>
        </Link>
      <button className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors">
        <Search size={22} />
        <span className="text-[10px] font-medium">Suche</span>
      </button>
      <a
        href="/wishlist"
        className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors"
      >
        <Heart size={22} />
        <span className="text-[10px] font-medium">Merkzettel</span>
      </a>
      <a
        href="/pricealerts"
        className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors"
      >
        <Bell size={22} />
        <span className="text-[10px] font-medium">Preiswecker</span>
      </a>
      <button className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors">
        <User size={22} />
        <span className="text-[10px] font-medium">Konto</span>
      </button>
    </nav>
  );
};

export default MobileBottomNav;
"use client";

import React from "react";
import Link from "next/link";
import { Home, Search, Heart, Bell, User } from "lucide-react";

const MobileBottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E0E0E0] flex md:hidden">
        <Link
          href="/"
          className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#20263E] hover:text-[var(--color-link)] transition-colors"
        >
          <Home size={22} />
          <span className="text-[10px] font-medium">Start</span>
        </Link>
      <button className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors">
        <Search size={22} />
        <span className="text-[10px] font-medium">Suche</span>
      </button>
      <a
        href="/wishlist"
        className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors"
      >
        <Heart size={22} />
        <span className="text-[10px] font-medium">Merkzettel</span>
      </a>
      <a
        href="/pricealerts"
        className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors"
      >
        <Bell size={22} />
        <span className="text-[10px] font-medium">Preiswecker</span>
      </a>
      <button className="flex flex-col items-center justify-center flex-1 py-2 gap-0.5 text-[#666666] hover:text-[var(--color-link)] transition-colors">
        <User size={22} />
        <span className="text-[10px] font-medium">Konto</span>
      </button>
    </nav>
  );
};

export default MobileBottomNav;
