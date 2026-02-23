"use client";

import React from 'react';
import { 
  Percent, 
  Smartphone, 
  Dumbbell, 
  Baby, 
  Home, 
  UtensilsCrossed, 
  Gamepad2, 
  Stethoscope, 
  Car, 
  Shirt, 
  PawPrint, 
  Plane,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

/**
 * CategoryBar component implementing a horizontal swipeable-style navigation bar
 * closely following the provided HTML structure and computed styles.
 */
const CategoryBar: React.FC = () => {
  const categories = [
    { title: "Deals", icon: <Percent size={24} className="text-[#F17720]" />, href: "https://www.idealo.de/preisvergleich/deals", isDeals: true },
    { title: "Elektroartikel", icon: <Smartphone size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/30311.html" },
    { title: "Sport & Outdoor", icon: <Dumbbell size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3626.html" },
    { title: "Baby & Kind", icon: <Baby size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/4033.html" },
    { title: "Haus & Garten", icon: <Home size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3686.html" },
    { title: "Essen & Trinken", icon: <UtensilsCrossed size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/12913.html" },
    { title: "Gaming & Spielen", icon: <Gamepad2 size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3326.html" },
    { title: "Drogerie & Gesundheit", icon: <Stethoscope size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3932.html" },
    { title: "Auto & Motorrad", icon: <Car size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/2400.html" },
    { title: "Mode & Accessoires", icon: <Shirt size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/9908.html" },
    { title: "Tierbedarf", icon: <PawPrint size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/7032.html" },
    { title: "Flug", icon: <Plane size={24} />, href: "https://flug.idealo.de/" },
  ];

  return (
    <section 
      className="w-full bg-white border-b border-[#E0E0E0] py-3 overflow-hidden" 
      aria-label="Kategorieleiste"
    >
        <div className="container">
          <div className="relative group flex items-center">
          {/* Navigation Arrows - Hidden if no overflow but styled as buttons for potential JS carousel */}
          <button 
              className="absolute left-2 z-10 p-1 bg-white rounded-full shadow-md invisible group-hover:visible border border-[#DEE2E6] hidden md:flex items-center justify-center"
            aria-label="zurück"
          >
            <ChevronLeft size={20} className="text-[#20263E]" />
          </button>

          {/* Horizontal Scroll Area */}
          <div className="flex overflow-x-auto hide-scrollbar scroll-smooth w-full space-x-6 py-1">
            {categories.map((cat, index) => (
              <a 
                key={index}
                href={cat.href}
                className="flex flex-col items-center justify-center min-w-max group/item cursor-pointer no-underline"
              >
                <div className="flex flex-col items-center">
                  <div className={`mb-1 transition-colors ${cat.isDeals ? 'text-[#F17720]' : 'text-[#20263E] group-hover/item:text-[var(--color-link)]'}`}>
                    {cat.icon}
                  </div>
                  <span className="text-[12px] font-normal leading-tight text-[#212121] group-hover/item:text-[var(--color-link)] text-center whitespace-nowrap">
                    {cat.title}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <button 
            className="absolute right-0 z-10 p-1 bg-white rounded-full shadow-md invisible group-hover:visible border border-[#E0E0E0] hidden md:flex items-center justify-center translate-x-[50%]"
            aria-label="vor"
          >
            <ChevronRight size={20} className="text-[#20263E]" />
          </button>
        </div>
      </div>

    </section>
  );
};

export default CategoryBar;"use client";

import React from 'react';
import { 
  Percent, 
  Smartphone, 
  Dumbbell, 
  Baby, 
  Home, 
  UtensilsCrossed, 
  Gamepad2, 
  Stethoscope, 
  Car, 
  Shirt, 
  PawPrint, 
  Plane,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

/**
 * CategoryBar component implementing a horizontal swipeable-style navigation bar
 * closely following the provided HTML structure and computed styles.
 */
const CategoryBar: React.FC = () => {
  const categories = [
    { title: "Deals", icon: <Percent size={24} className="text-[#F17720]" />, href: "https://www.idealo.de/preisvergleich/deals", isDeals: true },
    { title: "Elektroartikel", icon: <Smartphone size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/30311.html" },
    { title: "Sport & Outdoor", icon: <Dumbbell size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3626.html" },
    { title: "Baby & Kind", icon: <Baby size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/4033.html" },
    { title: "Haus & Garten", icon: <Home size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3686.html" },
    { title: "Essen & Trinken", icon: <UtensilsCrossed size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/12913.html" },
    { title: "Gaming & Spielen", icon: <Gamepad2 size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3326.html" },
    { title: "Drogerie & Gesundheit", icon: <Stethoscope size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/3932.html" },
    { title: "Auto & Motorrad", icon: <Car size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/2400.html" },
    { title: "Mode & Accessoires", icon: <Shirt size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/9908.html" },
    { title: "Tierbedarf", icon: <PawPrint size={24} />, href: "https://www.idealo.de/preisvergleich/SubProductCategory/7032.html" },
    { title: "Flug", icon: <Plane size={24} />, href: "https://flug.idealo.de/" },
  ];

  return (
    <section 
      className="w-full bg-white border-b border-[#E0E0E0] py-3 overflow-hidden" 
      aria-label="Kategorieleiste"
    >
        <div className="container">
          <div className="relative group flex items-center">
          {/* Navigation Arrows - Hidden if no overflow but styled as buttons for potential JS carousel */}
          <button 
              className="absolute left-2 z-10 p-1 bg-white rounded-full shadow-md invisible group-hover:visible border border-[#DEE2E6] hidden md:flex items-center justify-center"
            aria-label="zurück"
          >
            <ChevronLeft size={20} className="text-[#20263E]" />
          </button>

          {/* Horizontal Scroll Area */}
          <div className="flex overflow-x-auto hide-scrollbar scroll-smooth w-full space-x-6 py-1">
            {categories.map((cat, index) => (
              <a 
                key={index}
                href={cat.href}
                className="flex flex-col items-center justify-center min-w-max group/item cursor-pointer no-underline"
              >
                <div className="flex flex-col items-center">
                  <div className={`mb-1 transition-colors ${cat.isDeals ? 'text-[#F17720]' : 'text-[#20263E] group-hover/item:text-[var(--color-link)]'}`}>
                    {cat.icon}
                  </div>
                  <span className="text-[12px] font-normal leading-tight text-[#212121] group-hover/item:text-[var(--color-link)] text-center whitespace-nowrap">
                    {cat.title}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <button 
              className="absolute right-2 z-10 p-1 bg-white rounded-full shadow-md invisible group-hover:visible border border-[#DEE2E6] hidden md:flex items-center justify-center"
            aria-label="vor"
          >
            <ChevronRight size={20} className="text-[#20263E]" />
          </button>
        </div>
      </div>

    </section>
  );
};

export default CategoryBar;