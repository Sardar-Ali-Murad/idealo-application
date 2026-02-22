import React from 'react';

const NewsletterCTA: React.FC = () => {
  return (
    <section className="bg-[#F8F9FA] py-8 w-full flex flex-col items-center justify-center text-center">
      <div className="container max-w-[1280px] px-3">
        <h2 className="text-[20px] font-bold leading-[1.25] text-[#212121] mb-4 mt-0">
          idealo Deals, Aktionen & News per E-Mail erhalten
        </h2>
        <div className="flex justify-center">
          <a
            href="https://www.idealo.de/newsletter"
            className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] bg-white border border-[#0066C0] rounded-sm text-[#0066C0] text-[14px] font-medium no-underline transition-colors hover:bg-[#0066C0] hover:text-white"
          >
            Zum Newsletter anmelden
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewsletterCTA;
