import React from 'react';
import { Check, Info, Award, Tag, Zap } from 'lucide-react';

const TransparencyTrust = () => {
  return (
      <section className="bg-white home-band border-t border-[#E0E0E0]">
      <div className="container mx-auto px-[12px] max-w-[1280px]">
        {/* Header Title */}
        <h2 className="text-[20px] font-bold text-[#000000] text-center mb-[40px] leading-[1.25]">
          idealo – Die Nr. 1 im Preisvergleich
        </h2>

        {/* Trust Signals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px] mb-[48px]">
          {/* Transparenz für dich */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-[20px] text-[#666666]">
              <Tag size={48} strokeWidth={1.5} className="rotate-[135deg]" />
            </div>
            <h3 className="text-[16px] font-bold text-[#000000] mb-[12px]">
              Transparenz für dich
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#666666] max-w-[360px]">
              Es ist uns wichtig, dass du beim Einkaufen immer ein gutes Gefühl hast. Unsere Aufgabe ist es, für dich Transparenz unter Millionen von Online-Angeboten zu schaffen. Dass du die beste Kaufentscheidung für alles, was du brauchst, immer sicher treffen kannst, ist unser größtes Anliegen. Wir müssen dir nichts verkaufen und haben kein Lager, das geleert werden muss. Daher beraten wir dich immer objektiv. Die bei uns gelisteten Händler zahlen uns übrigens eine kleine Vergütung für unsere Dienstleistung. Für dich ist die Nutzung von idealo kostenlos. Und das bleibt auch so.
            </p>
          </div>

          {/* Unendliche Möglichkeiten */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-[20px] text-[#666666]">
              <Award size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-[16px] font-bold text-[#000000] mb-[12px]">
              Unendliche Möglichkeiten
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#666666] max-w-[360px]">
              Über 600 Millionen Angebote von rund 50.000 Händlern in unserem Preisvergleich bedeuten für dich einen umfassenden Überblick über den Markt. Egal was du suchst, wir haben es bestimmt. Zum besten Preis. Dein persönliches Angebot findest du ganz einfach dank unserer umfassenden Filter- und Sortierfunktionen. Du kannst dir dank unserer Testberichte, User-Meinungen und Ratgebertexte immer sicher sein, die beste Kaufentscheidung zu treffen, weil Qualität, genauso wie Preis, einfach dazu gehört. Merkzettel und Preiswecker machen günstig einkaufen einfach und komfortabel. Du entscheidest, was du kaufen möchtest und von wem. Unterwegs kannst du unsere App nutzen.
            </p>
          </div>

          {/* Ausgezeichnet */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-[20px] text-[#666666]">
              <Award size={48} strokeWidth={1.5} className="fill-current opacity-30" />
            </div>
            <h3 className="text-[16px] font-bold text-[#000000] mb-[12px]">
              Ausgezeichnet
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#666666] max-w-[360px]">
              Wir sind gut in dem, was wir tun, und gewinnen ständig Preise für unsere Zuverlässigkeit und unseren Service. Außerdem hat uns der TÜV Saarland als ersten Preisvergleich mit dem Siegel "geprüftes Vergleichsportal" für Transparenz, Aktualität, Datenschutz und Qualität ausgezeichnet (06/2024). Wir freuen uns sehr, dass der TÜV unsere Arbeit als Preisvergleich zertifiziert hat. Das ändert nichts daran, dass rund 700 Mitarbeitende aus fast 60 Nationen täglich daran arbeiten, dir ein einfaches, sorgenfreies und sicheres Einkaufen zu ermöglichen und idealo ständig zu verbessern.
            </p>
          </div>
        </div>

        {/* TUV Certification Section */}
        <div className="bg-[#F8F9FA] rounded-[4px] p-[24px] flex flex-col md:flex-row items-center justify-center gap-[32px] border border-[#E0E0E0]">
          {/* TUV Badge Placeholder - Representing the actual image from screenshots */}
          <div className="border-[2px] border-black bg-white flex flex-col items-center justify-between p-[8px] min-w-[120px] h-[90px]">
             <div className="text-[18px] font-bold flex items-center leading-none">
               TÜV <span className="text-[10px] ml-1 font-normal">SAARLAND</span>
             </div>
             <div className="text-[8px] font-bold text-center border-y border-black py-0.5 w-full">
               Geprüftes Vergleichsportal
             </div>
             <div className="text-[7px] text-center">
               06/2024 tuev-saar.de/SC46059
             </div>
          </div>

          {/* Certification List */}
          <div className="flex flex-col gap-[8px]">
            <h4 className="text-[16px] font-bold text-[#000000] mb-[4px]">
              zertifizierte Qualität
            </h4>
            <div className="grid grid-cols-2 gap-x-[32px] gap-y-[4px]">
              <div className="flex items-center gap-[8px] text-[14px] text-[#212121]">
                <Check size={16} className="text-[#2E7D32]" strokeWidth={3} />
                <span>Transparenz</span>
              </div>
              <div className="flex items-center gap-[8px] text-[14px] text-[#212121]">
                <Check size={16} className="text-[#2E7D32]" strokeWidth={3} />
                <span>Datenschutz</span>
              </div>
              <div className="flex items-center gap-[8px] text-[14px] text-[#212121]">
                <Check size={16} className="text-[#2E7D32]" strokeWidth={3} />
                <span>Aktualität</span>
              </div>
              <div className="flex items-center gap-[8px] text-[14px] text-[#212121]">
                <Check size={16} className="text-[#2E7D32]" strokeWidth={3} />
                <span>Suchoptionen</span>
              </div>
            </div>
            <a 
              href="#" 
              className="text-[14px] text-[var(--color-link)] font-medium hover:underline mt-[8px] flex items-center gap-[4px]"
            >
              Mehr Infos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparencyTrust;