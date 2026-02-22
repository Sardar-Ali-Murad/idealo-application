import React from 'react';

const NewsletterCTA: React.FC = () => {
  return (
<section className="bg-[var(--background)] home-band w-full flex flex-col items-center justify-center text-center">
        <div className="container max-w-[1280px] px-3">
          <h2 className="text-[20px] font-bold leading-[1.25] text-[#212121] mb-4 mt-0">
            idealo Deals, Aktionen & News per E-Mail erhalten
          </h2>
          <div className="flex justify-center">
            <a
              href="https://www.idealo.de/newsletter"
              className="btn-idealo-outline"
            >
              Zum Newsletter anmelden
            </a>
          </div>
        </div>
      </section>
  );
};

export default NewsletterCTA;
