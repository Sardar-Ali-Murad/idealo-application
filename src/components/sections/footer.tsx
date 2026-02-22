import React from 'react';
import { Check } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-white font-sans text-[#666666]">
      {/* Upper Footer - Trust Icons & Transparency Section */}
      <div className="bg-[#F8F9FA] py-8 border-t border-[#E0E0E0]">
        <div className="container mx-auto px-3 max-w-[1280px]">
          <h2 className="text-[20px] font-bold text-center text-[#212121] mb-12">
            idealo – Die Nr. 1 im Preisvergleich
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm leading-[1.6]">
            {/* Transparency Section */}
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-4 text-[#A0A0A0]">
                {/* Custom SVG placeholder for Price Tag/Transparency icon */}
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-45">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                  <line x1="7" y1="7" x2="7.01" y2="7"></line>
                </svg>
              </div>
              <h3 className="text-[16px] font-bold text-[#212121] mb-2">Transparenz für dich</h3>
              <p className="text-[13px] text-justify md:text-left">
                Es ist uns wichtig, dass du beim Einkaufen immer ein gutes Gefühl hast. Unsere Aufgabe ist es, für dich Transparenz unter Millionen von Online-Angeboten zu schaffen. Dass du die beste Kaufentscheidung für alles, was du brauchst, immer sicher treffen kannst, ist unser größtes Anliegen. Wir müssen dir nichts verkaufen und haben kein Lager, das geleert werden muss. Daher beraten wir dich immer objektiv. Die bei uns gelisteten Händler zahlen uns übrigens eine kleine Vergütung für unsere Dienstleistung. Für dich ist die Nutzung von idealo kostenlos. Und das bleibt auch so.
              </p>
            </div>

            {/* Possibilities Section */}
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-4 text-[#A0A0A0]">
                {/* Custom SVG placeholder for Ribbon/Award icon */}
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
              </div>
              <h3 className="text-[16px] font-bold text-[#212121] mb-2">Unendliche Möglichkeiten</h3>
              <p className="text-[13px] text-justify md:text-left">
                Über 600 Millionen Angebote von rund 50.000 Händlern in unserem Preisvergleich bedeuten für dich einen umfassenden Überblick über den Markt. Egal was du suchst, wir haben es bestimmt. Zum besten Preis. Dein persönliches Angebot findest du ganz einfach dank unserer umfassenden Filter- und Sortierfunktionen. Du kannst dir dank unserer Testberichte, User-Meinungen und Ratgebertexte immer sicher sein, die beste Kaufentscheidung zu treffen, weil Qualität, genauso wie Preis, einfach dazu gehört. Merkzettel und Preiswecker machen günstig einkaufen einfach und komfortabel. Du entscheidest, was du kaufen möchtest und von wem. Unterwegs kannst du unsere App nutzen.
              </p>
            </div>

            {/* Awarded Section */}
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-4 text-[#A0A0A0]">
                {/* Custom SVG placeholder for Trophy icon */}
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                  <path d="M4 22h16"></path>
                  <path d="M10 14.66V17c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-2.34"></path>
                  <path d="M18 4H6v7a6 6 0 0 0 12 0V4Z"></path>
                </svg>
              </div>
              <h3 className="text-[16px] font-bold text-[#212121] mb-2">Ausgezeichnet</h3>
              <p className="text-[13px] text-justify md:text-left">
                Wir sind gut in dem, was wir tun, und gewinnen ständig Preise für unsere Zuverlässigkeit und unseren Service. Außerdem hat uns der TÜV Saarland als ersten Preisvergleich mit dem Siegel "geprüftes Vergleichsportal" für Transparenz, Aktualität, Datenschutz und Qualität ausgezeichnet (08/2024). Wir freuen uns sehr, dass der TÜV unsere Arbeit als Preisvergleich zertifiziert hat. Das ändert nichts daran, dass rund 700 Mitarbeitende aus fast 60 Nationen täglich daran arbeiten, dir ein einfaches, sorgenfreies und sicheres Einkaufen zu ermöglichen und idealo ständig zu verbessern.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quality Certification Bar */}
      <div className="bg-[#F1F3F5] py-4 border-t border-[#E0E0E0]">
        <div className="container mx-auto px-3 max-w-[1280px]">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* TÜV Logo Placeholder */}
            <div className="bg-white p-2 border border-[#E0E0E0] rounded-[2px] flex items-center justify-center w-[160px] h-[70px]">
              <div className="text-center font-bold text-[#354757]">
                <div className="text-[18px] leading-none mb-0.5">TÜV</div>
                <div className="text-[8px] uppercase tracking-tighter text-[#666666]">SAARLAND</div>
                <div className="text-[8px] border-t border-[#354757] mt-1 pt-0.5 font-normal text-[#666666]">
                  Geprüftes<br/>Vergleichsportal
                </div>
              </div>
            </div>

            {/* Attributes Checklist */}
            <div className="flex flex-col">
              <h4 className="text-[14px] font-bold text-[#212121] mb-2">zertifizierte Qualität</h4>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                <div className="flex items-center text-[13px] text-[#212121]">
                  <Check className="w-4 h-4 text-[#354757] mr-1" strokeWidth={3} />
                  <span>Transparenz</span>
                </div>
                <div className="flex items-center text-[13px] text-[#212121]">
                  <Check className="w-4 h-4 text-[#354757] mr-1" strokeWidth={3} />
                  <span>Datenschutz</span>
                </div>
                <div className="flex items-center text-[13px] text-[#212121]">
                  <Check className="w-4 h-4 text-[#354757] mr-1" strokeWidth={3} />
                  <span>Aktualität</span>
                </div>
                <div className="flex items-center text-[13px] text-[#212121]">
                  <Check className="w-4 h-4 text-[#354757] mr-1" strokeWidth={3} />
                  <span>Suchoptionen</span>
                </div>
              </div>
              <a href="#" className="text-[13px] text-[#0066C0] mt-2 border-b border-transparent hover:border-[#0066C0]">Mehr Infos</a>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Blue Footer Bottom */}
      <div className="bg-[#354757] py-16">
        <div className="container mx-auto px-3 max-w-[1280px] h-[200px] flex items-end">
           {/* Placeholder for legal links and further navigation */}
           <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-white/70">
              <a href="#" className="hover:text-white transition-colors">Impressum</a>
              <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
              <a href="#" className="hover:text-white transition-colors">AGB</a>
              <a href="#" className="hover:text-white transition-colors">Presse</a>
              <a href="#" className="hover:text-white transition-colors">Jobs</a>
              <a href="#" className="hover:text-white transition-colors">Kontakt</a>
              <a href="#" className="hover:text-white transition-colors">Cookie-Einstellungen</a>
           </div>
        </div>
      </div>

      {/* Feedback Button Placeholder (as seen in screenshots) */}
      <div className="fixed bottom-0 left-0 z-50">
        <button className="bg-[#003B5C] text-white text-[12px] font-medium py-1 px-3 flex items-center gap-1.5 rounded-tr-[4px]">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
          Feedback / Meldung
        </button>
      </div>
    </footer>
  );
};

export default Footer;