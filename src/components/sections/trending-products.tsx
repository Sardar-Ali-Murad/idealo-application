import React from 'react';
import Image from 'next/image';

const trendingItems = [
  {
    id: 1,
    title: 'Schneeschieber',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
  {
    id: 2,
    title: 'Schneefräsen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-30.jpg',
  },
  {
    id: 3,
    title: 'Spielekonsolen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/roborock-saros-10r-21.jpg',
  },
  {
    id: 4,
    title: 'Schulbücher & Lernhilfen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
  {
    id: 5,
    title: 'Kochbücher',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-30.jpg',
  },
  {
    id: 6,
    title: 'Festplatten',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/roborock-saros-10r-21.jpg',
  },
  {
    id: 7,
    title: 'Mülltonnen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
];

const TrendingProducts = () => {
return (
      <section className="home-band bg-white overflow-hidden">
        <div className="container px-3 md:px-0">
        <h2 className="text-[20px] font-bold text-[#212121] mb-4">
          Aktuell im Trend
        </h2>
        
        <div className="relative group">
          {/* Scrollable Container */}
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar scroll-smooth">
            {trendingItems.map((item) => (
              <div 
                key={item.id} 
                className="flex-shrink-0 w-[140px] md:w-[160px] cursor-pointer group/item"
              >
                <div className="relative w-full aspect-square mb-2 bg-[var(--background)] rounded-[4px] border border-[#E0E0E0] p-4 flex items-center justify-center transition-shadow hover:shadow-card">
                  <div className="w-full h-full relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain mix-blend-multiply"
                      sizes="(max-width: 768px) 140px, 160px"
                    />
                  </div>
                </div>
                <p className="text-[14px] leading-[1.4] text-center text-[#212121] group-hover/item:text-[var(--color-link)] transition-colors line-clamp-2">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          {/* Navigation Arrows (Visible on hover if needed for desktop) */}
          <div className="hidden md:block">
            <button 
                className="absolute left-2 top-[40%] translate-y-[-50%] w-8 h-8 bg-white border border-[#DEE2E6] rounded-full flex items-center justify-center shadow-md z-10 hover:bg-[#F1F3F5] transition-colors"
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button 
              className="absolute right-[-12px] top-[40%] translate-y-[-50%] w-8 h-8 bg-white border border-[#E0E0E0] rounded-full flex items-center justify-center shadow-md z-10 hover:bg-[#F1F3F5] transition-colors"
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;import React from 'react';
import Image from 'next/image';

const trendingItems = [
  {
    id: 1,
    title: 'Schneeschieber',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
  {
    id: 2,
    title: 'Schneefräsen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-30.jpg',
  },
  {
    id: 3,
    title: 'Spielekonsolen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/roborock-saros-10r-21.jpg',
  },
  {
    id: 4,
    title: 'Schulbücher & Lernhilfen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
  {
    id: 5,
    title: 'Kochbücher',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-30.jpg',
  },
  {
    id: 6,
    title: 'Festplatten',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/roborock-saros-10r-21.jpg',
  },
  {
    id: 7,
    title: 'Mülltonnen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
];

const TrendingProducts = () => {
return (
        <section className="home-band bg-white overflow-hidden">
          <div className="container">
        <h2 className="text-[20px] font-bold text-[#212121] mb-4">
          Aktuell im Trend
        </h2>
        
        <div className="relative group">
          {/* Scrollable Container */}
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar scroll-smooth">
            {trendingItems.map((item) => (
              <div 
                key={item.id} 
                className="flex-shrink-0 w-[140px] md:w-[160px] cursor-pointer group/item"
              >
                <div className="relative w-full aspect-square mb-2 bg-[var(--background)] rounded-[4px] border border-[#E0E0E0] p-4 flex items-center justify-center transition-shadow hover:shadow-card">
                  <div className="w-full h-full relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain mix-blend-multiply"
                      sizes="(max-width: 768px) 140px, 160px"
                    />
                  </div>
                </div>
                <p className="text-[14px] leading-[1.4] text-center text-[#212121] group-hover/item:text-[var(--color-link)] transition-colors line-clamp-2">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          {/* Navigation Arrows (Visible on hover if needed for desktop) */}
          <div className="hidden md:block">
            <button 
                className="absolute left-2 top-[40%] translate-y-[-50%] w-8 h-8 bg-white border border-[#DEE2E6] rounded-full flex items-center justify-center shadow-md z-10 hover:bg-[#F1F3F5] transition-colors"
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button 
              className="absolute right-[-12px] top-[40%] translate-y-[-50%] w-8 h-8 bg-white border border-[#E0E0E0] rounded-full flex items-center justify-center shadow-md z-10 hover:bg-[#F1F3F5] transition-colors"
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;import React from 'react';
import Image from 'next/image';

const trendingItems = [
  {
    id: 1,
    title: 'Schneeschieber',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
  {
    id: 2,
    title: 'Schneefräsen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-30.jpg',
  },
  {
    id: 3,
    title: 'Spielekonsolen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/roborock-saros-10r-21.jpg',
  },
  {
    id: 4,
    title: 'Schulbücher & Lernhilfen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
  {
    id: 5,
    title: 'Kochbücher',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-30.jpg',
  },
  {
    id: 6,
    title: 'Festplatten',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/roborock-saros-10r-21.jpg',
  },
  {
    id: 7,
    title: 'Mülltonnen',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c4edb08b-0b16-4a29-bec7-c89ea14040c9-idealo-de/assets/images/240x200-29.jpg',
  },
];

const TrendingProducts = () => {
return (
        <section className="home-band bg-white overflow-hidden">
          <div className="container">
        <h2 className="text-[20px] font-bold text-[#212121] mb-4">
          Aktuell im Trend
        </h2>
        
        <div className="relative group">
          {/* Scrollable Container */}
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar scroll-smooth">
            {trendingItems.map((item) => (
              <div 
                key={item.id} 
                className="flex-shrink-0 w-[140px] md:w-[160px] cursor-pointer group/item"
              >
                <div className="relative w-full aspect-square mb-2 bg-[var(--background)] rounded-[4px] border border-[#E0E0E0] p-4 flex items-center justify-center transition-shadow hover:shadow-card">
                  <div className="w-full h-full relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain mix-blend-multiply"
                      sizes="(max-width: 768px) 140px, 160px"
                    />
                  </div>
                </div>
                <p className="text-[14px] leading-[1.4] text-center text-[#212121] group-hover/item:text-[var(--color-link)] transition-colors line-clamp-2">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          {/* Navigation Arrows (Visible on hover if needed for desktop) */}
          <div className="hidden md:block">
            <button 
                className="absolute left-2 top-[40%] translate-y-[-50%] w-8 h-8 bg-white border border-[#DEE2E6] rounded-full flex items-center justify-center shadow-md z-10 hover:bg-[#F1F3F5] transition-colors"
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button 
                className="absolute right-2 top-[40%] translate-y-[-50%] w-8 h-8 bg-white border border-[#DEE2E6] rounded-full flex items-center justify-center shadow-md z-10 hover:bg-[#F1F3F5] transition-colors"
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;