import React from 'react';
import Image from 'next/image';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const HeroTeaser = () => {
  // Section Assets
  const pokemonBanner = "https://cdn.idealo.com/storage/teaser/de_DE/images/XL_NEWandXXL_NEW_544_2e6a52d3-b740-414c-bbd9-2c2799396ff6_pokemon-XL-XXL_1088x1064_max150kb.jpg";
  const airpodsImg = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/apple-airpods-pro-3-2.jpg";
  const iphoneImg = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/apple-iphone-17-3.jpg";
  const windowsImg = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/microsoft-windows-11-pro-9.jpg";

  const products = [
    {
      id: 1,
      image: airpodsImg,
      title: "Apple AirPods Pro 2 (USB-C)",
      category: "in Bluetooth-Kopf...",
      tags: ["Bestseller"],
      price: "239,00 €",
      note: "Note Ø 1,4",
      stars: 5,
      reviews: "18"
    },
    {
      id: 2,
      image: iphoneImg,
      title: "Apple iPhone 16 Pro 128GB Desert Titanium",
      category: "in 5G Handy",
      tags: ["Bestseller"],
      price: "1.049,00 €",
      note: "Note Ø 1,3",
      stars: 5,
      reviews: "10",
      energy: "A"
    },
    {
      id: 3,
      image: windowsImg,
      title: "Microsoft Windows 11 Pro Retail",
      category: "in Betriebssysteme",
      tags: ["Bestseller"],
      price: "18,90 €",
      note: null,
      stars: 4.5,
      reviews: "155"
    }
  ];

return (
      <section className="bg-[var(--background)] home-band px-3 lg:px-0">
        <div className="container max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Main Content Area (Products Carousel/Grid) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-[20px] font-bold text-[#212121] leading-[1.25] m-0">
                Beliebte Produkte
              </h2>
            </div>

            <div className="relative group">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 overflow-hidden">
                {products.map((product) => (
                  <div 
                    key={product.id} 
                    className="card-idealo p-3 flex flex-col h-full transition-shadow hover:shadow-md relative"
                  >
                    <button className="absolute top-2 right-2 text-[#666666] hover:text-red-500 transition-colors z-10">
                      <Heart size={20} strokeWidth={1.5} />
                    </button>

                      <div className="relative h-[160px] w-full mb-3 flex items-center justify-center">
                        <Image 
                          src={product.image} 
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-contain p-2"
                        />
                      {product.energy && (
                        <div className="absolute left-0 bottom-0 bg-[#2E7D32] text-white text-[10px] font-bold px-1 py-0.5 rounded-sm">
                          {product.energy}
                        </div>
                      )}
                    </div>

                    <div className="flex-grow">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {product.tags.map((tag, idx) => (
                          <span key={idx} className="bg-[#EBF5FB] text-[var(--color-link)] text-[10px] font-bold uppercase py-0.5 px-1 rounded-[3px]">
                            {tag}
                          </span>
                        ))}
                        <span className="text-[#666666] text-[12px] leading-tight">
                          {product.category}
                        </span>
                      </div>
                      
                      <h3 className="text-[14px] leading-[1.4] font-normal text-[#212121] line-clamp-2 hover:text-[var(--color-link)] cursor-pointer mb-2">
                        {product.title}
                      </h3>

                      <div className="mt-auto">
                        <div className="flex items-center gap-1 mb-2">
                          {product.note && (
                            <span className="bg-[#EBF5FB] text-[#212121] text-[11px] px-1 py-0.5">
                              {product.note}
                            </span>
                          )}
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={12} 
                                fill={i < Math.floor(product.stars) ? "#354757" : "none"} 
                                color="#354757" 
                                strokeWidth={2}
                              />
                            ))}
                          </div>
                          <span className="text-[#666666] text-[12px]">{product.reviews}</span>
                        </div>
                        
                        <div className="flex items-baseline gap-1">
                          <span className="text-[12px] text-[#212121]">ab</span>
                          <span className="text-[16px] font-bold text-[#212121]">
                            {product.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Manual Nav controls (Desktop) - Not strictly functional for this teaser clone but visual representation */}
                <button aria-label="Zurück" className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full hidden lg:flex items-center justify-center shadow-md z-20 text-[#212121] hover:bg-[#F1F3F5] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronLeft size={20} />
                </button>
                <button aria-label="Weiter" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full hidden lg:flex items-center justify-center shadow-md z-20 text-[#212121] hover:bg-[#F1F3F5] opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Hero Campaign Banner */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <a 
              href="https://www.idealo.de/aktion/pokemon" 
              className="relative block w-full aspect-[1088/1064] lg:aspect-square overflow-hidden rounded-[4px] shadow-sm transform transition-transform hover:scale-[1.005]"
            >
              <Image
                  src={pokemonBanner}
                  alt="30 Jahre Pokémon"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 lg:p-10">
                <h3 className="text-white text-[28px] lg:text-[40px] font-bold leading-tight mb-2">
                  30 Jahre Pokémon
                </h3>
                <div className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-bold text-[14px] rounded-sm hover:bg-white hover:text-black transition-colors w-fit">
                  Schnapp sie dir alle!
                </div>
              </div>
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default HeroTeaser;import React from 'react';
import Image from 'next/image';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const HeroTeaser = () => {
  // Section Assets
  const pokemonBanner = "https://cdn.idealo.com/storage/teaser/de_DE/images/XL_NEWandXXL_NEW_544_2e6a52d3-b740-414c-bbd9-2c2799396ff6_pokemon-XL-XXL_1088x1064_max150kb.jpg";
  const airpodsImg = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/apple-airpods-pro-3-2.jpg";
  const iphoneImg = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/apple-iphone-17-3.jpg";
  const windowsImg = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/microsoft-windows-11-pro-9.jpg";

  const products = [
    {
      id: 1,
      image: airpodsImg,
      title: "Apple AirPods Pro 2 (USB-C)",
      category: "in Bluetooth-Kopf...",
      tags: ["Bestseller"],
      price: "239,00 €",
      note: "Note Ø 1,4",
      stars: 5,
      reviews: "18"
    },
    {
      id: 2,
      image: iphoneImg,
      title: "Apple iPhone 16 Pro 128GB Desert Titanium",
      category: "in 5G Handy",
      tags: ["Bestseller"],
      price: "1.049,00 €",
      note: "Note Ø 1,3",
      stars: 5,
      reviews: "10",
      energy: "A"
    },
    {
      id: 3,
      image: windowsImg,
      title: "Microsoft Windows 11 Pro Retail",
      category: "in Betriebssysteme",
      tags: ["Bestseller"],
      price: "18,90 €",
      note: null,
      stars: 4.5,
      reviews: "155"
    }
  ];

  return (
        <section className="bg-[var(--background)] home-band">
          <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Main Content Area (Products Carousel/Grid) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-[20px] font-bold text-[#212121] leading-[1.25] m-0">
                Beliebte Produkte
              </h2>
            </div>

            <div className="relative group">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 overflow-hidden">
                {products.map((product) => (
                  <div 
                    key={product.id} 
                    className="card-idealo p-3 flex flex-col h-full transition-shadow hover:shadow-md relative"
                  >
                    <button className="absolute top-2 right-2 text-[#666666] hover:text-red-500 transition-colors z-10">
                      <Heart size={20} strokeWidth={1.5} />
                    </button>

                      <div className="relative h-[160px] w-full mb-3 flex items-center justify-center">
                        <Image 
                          src={product.image} 
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-contain p-2"
                        />
                      {product.energy && (
                        <div className="absolute left-0 bottom-0 bg-[#2E7D32] text-white text-[10px] font-bold px-1 py-0.5 rounded-sm">
                          {product.energy}
                        </div>
                      )}
                    </div>

                    <div className="flex-grow">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {product.tags.map((tag, idx) => (
                          <span key={idx} className="bg-[#EBF5FB] text-[var(--color-link)] text-[10px] font-bold uppercase py-0.5 px-1 rounded-[3px]">
                            {tag}
                          </span>
                        ))}
                        <span className="text-[#666666] text-[12px] leading-tight">
                          {product.category}
                        </span>
                      </div>
                      
                      <h3 className="text-[14px] leading-[1.4] font-normal text-[#212121] line-clamp-2 hover:text-[var(--color-link)] cursor-pointer mb-2">
                        {product.title}
                      </h3>

                      <div className="mt-auto">
                        <div className="flex items-center gap-1 mb-2">
                          {product.note && (
                            <span className="bg-[#EBF5FB] text-[#212121] text-[11px] px-1 py-0.5">
                              {product.note}
                            </span>
                          )}
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={12} 
                                fill={i < Math.floor(product.stars) ? "#354757" : "none"} 
                                color="#354757" 
                                strokeWidth={2}
                              />
                            ))}
                          </div>
                          <span className="text-[#666666] text-[12px]">{product.reviews}</span>
                        </div>
                        
                        <div className="flex items-baseline gap-1">
                          <span className="text-[12px] text-[#212121]">ab</span>
                          <span className="text-[16px] font-bold text-[#212121]">
                            {product.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Manual Nav controls (Desktop) - Not strictly functional for this teaser clone but visual representation */}
                <button aria-label="Zurück" className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full hidden lg:flex items-center justify-center shadow-md z-20 text-[#212121] hover:bg-[#F1F3F5] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronLeft size={20} />
                </button>
                <button aria-label="Weiter" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full hidden lg:flex items-center justify-center shadow-md z-20 text-[#212121] hover:bg-[#F1F3F5] opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Hero Campaign Banner */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <a 
              href="https://www.idealo.de/aktion/pokemon" 
              className="relative block w-full aspect-[1088/1064] lg:aspect-square overflow-hidden rounded-[4px] shadow-sm transform transition-transform hover:scale-[1.005]"
            >
              <Image
                  src={pokemonBanner}
                  alt="30 Jahre Pokémon"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 lg:p-10">
                <h3 className="text-white text-[28px] lg:text-[40px] font-bold leading-tight mb-2">
                  30 Jahre Pokémon
                </h3>
                <div className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-bold text-[14px] rounded-sm hover:bg-white hover:text-black transition-colors w-fit">
                  Schnapp sie dir alle!
                </div>
              </div>
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default HeroTeaser;