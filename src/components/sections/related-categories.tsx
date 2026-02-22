import React from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';

const RelatedCategories = () => {
  const categories = [
    {
      title: 'Skijacken',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/the-north-face-boys-reversible-perrito-hooded-jack-19.jpg',
      link: '#'
    },
    {
      title: 'Funktionsunterwäsche',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/XL_NEWandXXL_NEW_544_767be007-308d-4fdc-a491-014d8-28.jpg',
      link: '#'
    },
    {
      title: 'Ski Alpin',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/mittelgross-4.jpg',
      link: '#'
    }
  ];

  const products = [
    {
      category: 'Eishockey-Schlittschuhe',
      name: 'Roces RSK 2',
      price: '65,99 €',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/the-north-face-boys-reversible-perrito-hooded-jack-19.jpg', // Using placeholder from assets
      link: '#'
    },
    {
      category: 'Skischuhtasche',
      name: 'Leki Ski Boot Bag WCR 60L',
      price: '56,95 €',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/XL_NEWandXXL_NEW_544_767be007-308d-4fdc-a491-014d8-28.jpg', // Using placeholder from assets
      link: '#'
    },
    {
      category: 'Skijacken',
      name: 'Ortovox Swisswool Piz Boè M (61526)',
      price: '210,00 €',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/the-north-face-boys-reversible-perrito-hooded-jack-19.jpg', // Using placeholder from assets
      link: '#'
    }
  ];

return (
      <section className="bg-[var(--background)] home-band">
        <div className="container mx-auto px-3 max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-12 xl:col-span-8">
            {/* Dazu passende Kategorien */}
            <div className="mb-8">
              <h2 className="text-[20px] font-bold text-[#000000] mb-4">Dazu passende Kategorien</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {categories.map((cat, idx) => (
                  <a 
                    key={idx} 
                    href={cat.link}
                    className="flex items-center justify-between bg-white border border-[#E0E0E0] rounded-[4px] p-3 shadow-card hover:no-underline transition-shadow"
                  >
                    <span className="text-[14px] font-product-name text-[#212121] truncate pr-2">{cat.title}</span>
                    <div className="w-[60px] h-[60px] relative flex-shrink-0">
                        <Image 
                          src={cat.image} 
                          alt={cat.title}
                          fill
                          sizes="60px"
                          className="object-contain"
                        />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Dazu passende Produkte */}
            <div>
              <h2 className="text-[20px] font-bold text-[#000000] mb-4">Dazu passende Produkte</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {products.map((prod, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white border border-[#E0E0E0] rounded-[4px] p-3 shadow-card flex flex-col relative group"
                  >
                    <button 
                      className="absolute top-2 right-2 z-10 p-1 text-[#666666] hover:text-[#212121]"
                      aria-label="Add to wishlist"
                    >
                      <Heart size={20} />
                    </button>
                    
                    <a href={prod.link} className="flex flex-col h-full hover:no-underline">
                      <div className="w-full aspect-square relative mb-3">
                          <Image 
                            src={prod.image} 
                            alt={prod.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                            className="object-contain p-2"
                          />
                      </div>
                      
                      <div className="flex-grow">
                        <span className="block text-[12px] text-[#666666] mb-1 leading-tight">{prod.category}</span>
                        <h3 className="text-[14px] font-product-name text-[#212121] leading-[1.4] mb-4 line-clamp-2">
                          {prod.name}
                        </h3>
                      </div>
                      
                      <div className="mt-auto">
                        <span className="text-[16px] font-bold text-[#212121]">
                          <span className="text-[12px] font-normal mr-1">ab</span>
                          {prod.price}
                        </span>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Promotional Banner Area - Desktop Only */}
          <div className="hidden lg:block lg:col-span-12 xl:col-span-4 h-full">
            <div className="relative rounded-[4px] overflow-hidden h-full min-h-[400px]">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/XL_NEWandXXL_NEW_544_767be007-308d-4fdc-a491-014d8-28.jpg" 
                  alt="Ab auf die Piste"
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-8">
                <div className="bg-[#0066C0] text-white inline-block px-4 py-2 text-[24px] font-bold transform -rotate-2 w-fit mb-4">
                  AB AUF DIE PISTE!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedCategories;