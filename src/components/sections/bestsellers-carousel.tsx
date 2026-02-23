import React from 'react';
import Image from 'next/image';
import { Star, Heart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  rating?: string;
  reviews?: number;
  note?: string;
  isBestseller?: boolean;
  extraIcon?: string;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Apple iPhone 17',
    category: 'in 5G Handy',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/new-balance-530-14.jpg', // Using closest available image from assets as indicated by naming logic in prompt if names don't match exactly
    price: '809,90 €',
    note: 'Note Ø 1,5',
    reviews: 10,
    isBestseller: true,
  },
  {
    id: '2',
    name: 'New Balance 530',
    category: 'in Chunky-Sneaker',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/new-balance-530-14.jpg',
    price: '64,99 €',
    reviews: 35,
    isBestseller: true,
  },
  {
    id: '3',
    name: 'Adidas Adizero EVO SL',
    category: 'in Lightweight Tr...',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/adidas-adizero-evo-sl-15.jpg',
    price: '94,47 €',
    note: 'Note Ø 2,0',
    reviews: 10,
    isBestseller: true,
  },
  {
    id: '4',
    name: 'Apple Watch Series 11',
    category: 'in iOS Smartwatch',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/apple-watch-series-11-6.jpg',
    price: '368,00 €',
    note: 'Note Ø 1,6',
    reviews: 6,
    isBestseller: true,
  },
  {
    id: '5',
    name: 'Celimax The Vita-A Retinal Shot Tightening Booster -...',
    category: 'in Anti-Aging Ser...',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/celimax-the-vita-a-retinal-shot-tightening-booster-16.jpg',
    price: '16,15 €',
    reviews: 1,
    isBestseller: true,
  },
];

const BestsellersCarousel: React.FC = () => {
return (
      <section className="bg-[var(--background)] home-band">
        <div className="container mx-auto px-3 max-w-[1280px]">
        <h2 className="text-[20px] font-bold text-[#000000] mb-4 leading-[1.25]">
          Entdecke die Bestseller
        </h2>
        
        <div className="relative group">
          <div className="flex overflow-x-auto gap-2 pb-4 hide-scrollbar snap-x snap-mandatory">
            {PRODUCTS.map((product) => (
              <div 
                key={product.id}
                className="flex-none w-[170px] sm:w-[210px] card-idealo relative flex flex-col p-3 snap-start"
              >
                {/* Wishlist Icon */}
                <button className="absolute top-2 right-2 z-10 p-1 text-[var(--color-link)] hover:text-[var(--color-link)]/80 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>

                {/* Energy Label Placeholder (Matching screenshot logic) */}
                {product.id === '1' && (
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-[#2E7D32] text-white text-[10px] font-bold px-1 rounded-sm leading-tight flex items-center">
                      A
                      <div className="ml-0.5 border-l-4 border-l-transparent border-t-4 border-t-white border-b-4 border-b-transparent"></div>
                    </div>
                  </div>
                )}

                {/* Image Container */}
                <div className="relative w-full aspect-square mb-3 flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={160}
                    height={160}
                    className="object-contain max-h-full max-w-full"
                  />
                </div>

                {/* Info Area */}
                <div className="flex flex-col flex-grow">
                  {/* Bestseller Badge */}
                  {product.isBestseller && (
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="bg-[var(--color-link)] text-white text-[10px] font-bold uppercase px-1 leading-tight rounded-[2px]">
                        Bestseller
                      </span>
                      <span className="text-[#666666] text-[10px] truncate max-w-[90px]">
                        {product.category}
                      </span>
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="text-[14px] text-[#212121] leading-[1.4] mb-2 font-normal line-clamp-2 min-h-[40px]">
                    <a href="#" className="text-inherit hover:underline border-none">
                      {product.name}
                    </a>
                  </h3>

                  {/* Rating/Note Row */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 mb-2">
                    {product.note && (
                      <span className="bg-[#EBF5FB] text-[var(--color-link)] text-[10px] font-medium px-1.5 py-0.5 rounded-[3px] whitespace-nowrap">
                        {product.note}
                      </span>
                    )}
                    <div className="flex items-center">
                      <div className="flex mr-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-2.5 h-2.5 ${i < 4 ? 'fill-[#666666] text-[#666666]' : 'text-[#E0E0E0] fill-[#E0E0E0]'}`} />
                        ))}
                      </div>
                      <span className="text-[#666666] text-[10px]">
                        {product.reviews}
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#666666] text-[12px]">ab</span>
                    <span className="text-[16px] font-bold text-[#212121]">
                      {product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Last Item (Generic visual placeholder for continuation) */}
            <div className="flex-none w-[170px] sm:w-[210px] bg-white/50 rounded-[4px] border border-[#E0E0E0]/50" />
          </div>

          {/* Carousel Arrows (Visible only on desktop/hover) */}
            <button className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full shadow-md items-center justify-center z-20 hover:bg-[#F1F3F5]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full shadow-md items-center justify-center z-20 hover:bg-[#F1F3F5]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestsellersCarousel;import React from 'react';
import Image from 'next/image';
import { Star, Heart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  rating?: string;
  reviews?: number;
  note?: string;
  isBestseller?: boolean;
  extraIcon?: string;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Apple iPhone 17',
    category: 'in 5G Handy',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/new-balance-530-14.jpg', // Using closest available image from assets as indicated by naming logic in prompt if names don't match exactly
    price: '809,90 €',
    note: 'Note Ø 1,5',
    reviews: 10,
    isBestseller: true,
  },
  {
    id: '2',
    name: 'New Balance 530',
    category: 'in Chunky-Sneaker',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/new-balance-530-14.jpg',
    price: '64,99 €',
    reviews: 35,
    isBestseller: true,
  },
  {
    id: '3',
    name: 'Adidas Adizero EVO SL',
    category: 'in Lightweight Tr...',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/adidas-adizero-evo-sl-15.jpg',
    price: '94,47 €',
    note: 'Note Ø 2,0',
    reviews: 10,
    isBestseller: true,
  },
  {
    id: '4',
    name: 'Apple Watch Series 11',
    category: 'in iOS Smartwatch',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/apple-watch-series-11-6.jpg',
    price: '368,00 €',
    note: 'Note Ø 1,6',
    reviews: 6,
    isBestseller: true,
  },
  {
    id: '5',
    name: 'Celimax The Vita-A Retinal Shot Tightening Booster -...',
    category: 'in Anti-Aging Ser...',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/celimax-the-vita-a-retinal-shot-tightening-booster-16.jpg',
    price: '16,15 €',
    reviews: 1,
    isBestseller: true,
  },
];

const BestsellersCarousel: React.FC = () => {
return (
        <section className="bg-[var(--background)] home-band">
          <div className="container">
        <h2 className="text-[20px] font-bold text-[#000000] mb-4 leading-[1.25]">
          Entdecke die Bestseller
        </h2>
        
        <div className="relative group">
          <div className="flex overflow-x-auto gap-2 pb-4 hide-scrollbar snap-x snap-mandatory">
            {PRODUCTS.map((product) => (
              <div 
                key={product.id}
                className="flex-none w-[170px] sm:w-[210px] card-idealo relative flex flex-col p-3 snap-start"
              >
                {/* Wishlist Icon */}
                <button className="absolute top-2 right-2 z-10 p-1 text-[var(--color-link)] hover:text-[var(--color-link)]/80 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>

                {/* Energy Label Placeholder (Matching screenshot logic) */}
                {product.id === '1' && (
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-[#2E7D32] text-white text-[10px] font-bold px-1 rounded-sm leading-tight flex items-center">
                      A
                      <div className="ml-0.5 border-l-4 border-l-transparent border-t-4 border-t-white border-b-4 border-b-transparent"></div>
                    </div>
                  </div>
                )}

                {/* Image Container */}
                <div className="relative w-full aspect-square mb-3 flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={160}
                    height={160}
                    className="object-contain max-h-full max-w-full"
                  />
                </div>

                {/* Info Area */}
                <div className="flex flex-col flex-grow">
                  {/* Bestseller Badge */}
                  {product.isBestseller && (
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="bg-[var(--color-link)] text-white text-[10px] font-bold uppercase px-1 leading-tight rounded-[2px]">
                        Bestseller
                      </span>
                      <span className="text-[#666666] text-[10px] truncate max-w-[90px]">
                        {product.category}
                      </span>
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="text-[14px] text-[#212121] leading-[1.4] mb-2 font-normal line-clamp-2 min-h-[40px]">
                    <a href="#" className="text-inherit hover:underline border-none">
                      {product.name}
                    </a>
                  </h3>

                  {/* Rating/Note Row */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 mb-2">
                    {product.note && (
                      <span className="bg-[#EBF5FB] text-[var(--color-link)] text-[10px] font-medium px-1.5 py-0.5 rounded-[3px] whitespace-nowrap">
                        {product.note}
                      </span>
                    )}
                    <div className="flex items-center">
                      <div className="flex mr-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-2.5 h-2.5 ${i < 4 ? 'fill-[#666666] text-[#666666]' : 'text-[#E0E0E0] fill-[#E0E0E0]'}`} />
                        ))}
                      </div>
                      <span className="text-[#666666] text-[10px]">
                        {product.reviews}
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#666666] text-[12px]">ab</span>
                    <span className="text-[16px] font-bold text-[#212121]">
                      {product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Last Item (Generic visual placeholder for continuation) */}
            <div className="flex-none w-[170px] sm:w-[210px] bg-white/50 rounded-[4px] border border-[#E0E0E0]/50" />
          </div>

          {/* Carousel Arrows (Visible only on desktop/hover) */}
            <button className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full shadow-md items-center justify-center z-20 hover:bg-[#F1F3F5]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-[#DEE2E6] rounded-full shadow-md items-center justify-center z-20 hover:bg-[#F1F3F5]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestsellersCarousel;