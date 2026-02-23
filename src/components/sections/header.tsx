"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Heart, Bell, User, Menu, Leaf, X } from "lucide-react";

const Header = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const trendingSearches = [
    "erhabene helden pokemon",
    "teleskoplanze hochdruckreiniger",
    "pixel 10a",
    "marsiglia waschmittel",
    "iron eye mascara",
    "teleskoplanze kärcher",
    "makita schneefräse akku",
    "powerjet hochdruckreiniger",
    "ninja airfryer",
    "titanpfanne",
  ];

  return (
    <header className="w-full bg-[#20263E] text-white">
      {/* Top Vertical Bar */}
      <div className="mx-auto flex h-[32px] max-w-[1280px] items-center justify-between px-[12px]">
        <ul className="flex h-full list-none items-center p-0 m-0" role="menu">
          <li className="h-full" role="none">
<span className="flex h-full items-center px-[12px] text-[13px] font-medium text-white bg-white/10 cursor-pointer">
                Shopping
              </span>
          </li>
          <li className="relative h-full before:absolute before:left-0 before:top-1/4 before:h-1/2 before:w-[1px] before:bg-[#ffffff33]" role="none">
            <a
              href="https://flug.idealo.de/"
              className="flex h-full items-center px-[12px] text-[13px] font-medium text-[#ffffffb3] hover:text-white transition-colors"
              role="menuitem"
            >
              Flug
            </a>
          </li>
          <li className="relative h-full before:absolute before:left-0 before:top-1/4 before:h-1/2 before:w-[1px] before:bg-[#ffffff33]" role="none">
            <a
              href="https://www.idealo.de/magazin/"
              className="flex h-full items-center px-[12px] text-[13px] font-medium text-[#ffffffb3] hover:text-white transition-colors"
              role="menuitem"
            >
              Magazin
            </a>
          </li>
        </ul>

        <a
          href="https://www.idealo.de/unternehmen/nachhaltigkeit"
          className="flex items-center gap-1 group"
        >
          <span className="hidden sm:inline text-[12px] text-[#ffffffb3] group-hover:text-white group-hover:underline">
            Nachhaltigkeit bei idealo
          </span>
          <div className="flex items-center bg-[#2E7D32] rounded px-1.5 py-0.5">
            <Leaf size={14} className="text-white fill-white" />
          </div>
        </a>
      </div>

      {/* Main Header Area */}
      <div className="mx-auto max-w-[1280px] px-[12px] py-[12px]">
        <div className="grid grid-cols-[auto_1fr_auto] gap-x-4 lg:gap-x-8 items-center">
          {/* Logo and Menu */}
          <div className="flex items-center gap-4">
            <button className="flex flex-col items-center justify-center group" aria-label="Kategorien">
              <Menu size={24} className="text-white" />
              <span className="text-[10px] font-semibold uppercase mt-1 hidden md:block">Kategorien</span>
            </button>
              <Link href="/" className="block">
                <div className="flex items-baseline">
                  <span className="text-[32px] font-bold tracking-tighter leading-none">
                    idealo
                  </span>
                  <span className="w-2.5 h-2.5 bg-[#F17720] rounded-full ml-1 mb-1" />
                </div>
              </Link>
          </div>

          {/* Search Bar */}
          <div className="relative z-50">
            <form className="relative flex items-center h-[44px]">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Ich suche ..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full h-[40px] pl-4 pr-[80px] rounded-[4px] border-none text-[16px] text-[#212121] bg-white focus:outline-none focus:ring-0"
                />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center pr-2 h-full">
                  {searchValue && (
                    <button
                      type="button"
                      onClick={() => setSearchValue("")}
                      className="p-2 text-[#666]"
                    >
                      <X size={18} />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="p-2 text-[#20263E]"
                    aria-label="Suche starten"
                  >
                    <Search size={24} />
                  </button>
                </div>
              </div>
            </form>

            {/* Suggestions Overlay */}
            {isSearchFocused && (
              <>
                <div 
                  className="fixed inset-0 bg-black/50 -z-10" 
                  onClick={() => setIsSearchFocused(false)}
                />
                <div className="absolute top-[calc(100%-4px)] left-0 w-full bg-white rounded-b-[4px] shadow-lg text-[#212121] overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#eee]">
                    <span className="text-[14px] font-bold text-[#666]">Beliebte Suchen</span>
                  </div>
                  <ol className="list-none m-0 p-0">
                    {trendingSearches.map((term, idx) => (
                      <li key={idx}>
                        <a
                          href={`#search?q=${encodeURIComponent(term)}`}
                          className="flex items-center px-4 py-2 hover:bg-[#f1f3f5] text-[14px] transition-colors"
                        >
                          <Search size={14} className="mr-3 text-[#666]" />
                          {term}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            )}
          </div>

          {/* Right Action Icons */}
            <div className="flex items-center gap-4 lg:gap-6">
              <Link href="/wishlist" className="flex flex-col items-center justify-center group">
                <Heart size={24} className="text-white group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-semibold uppercase mt-1 hidden lg:block">
                  Merkzettel
                </span>
              </Link>
              <Link href="/pricealerts" className="flex flex-col items-center justify-center group">
                <Bell size={24} className="text-white group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-semibold uppercase mt-1 hidden lg:block">
                  Preiswecker
                </span>
              </Link>
            <button className="flex flex-col items-center justify-center group">
              <User size={24} className="text-white group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-semibold uppercase mt-1 hidden lg:block">Anmelden</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;