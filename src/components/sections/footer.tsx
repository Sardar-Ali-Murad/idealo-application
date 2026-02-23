import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Footer = () => {
  const left = {
    title: "idealo",
    links: [
      { label: "About us", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Old appliance disposal", href: "#" },
      { label: "Press", href: "#" },
      { label: "Jobs", href: "#" },
      { label: "Friends", href: "#" },
    ],
  };

  const middle = [
    {
      title: "Travel",
      links: [
        {
          label: "Flight Price Comparison",
          href: "https://flug.idealo.de/",
        },
      ],
    },
    {
      title: "Customer Service",
      links: [{ label: "Help Topics", href: "#" }],
    },
  ];

  const right = {
    title: "Business",
    links: [
      { label: "Retailers", href: "#" },
      { label: "Service Providers", href: "#" },
      { label: "Shop registration", href: "#" },
      { label: "Affiliate Partner Program", href: "#" },
      { label: "idealo Partner Magazine", href: "#" },
    ],
  };

  const follow = {
    title: "Follow us",
    links: [
      { label: "Newsletter", href: "https://www.idealo.de/newsletter" },
      { label: "idealo Magazine", href: "https://www.idealo.de/magazin/" },
      { label: "Facebook", href: "#" },
      { label: "Instagram", href: "#" },
    ],
  };

  const mobileColumns = [left, ...middle, right, follow];

  return (
    <footer className="w-full bg-[#0A3761] text-white">
      {/* CTA line (idealo-style) */}
      <div className="border-b border-white/10">
        <div className="container mx-auto max-w-[1280px] px-3 py-4">
          <p className="text-center text-[13px] leading-[1.4] text-white/90">
            Bring the idealo price comparison to your smartphone!
          </p>
        </div>
      </div>

        <div className="container py-10">
          {/* Desktop/tablet: multi column */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8">
            {/* Left column: idealo + links */}
            <div>
              <div className="text-[20px] font-bold tracking-tight mb-4">idealo</div>
              <ul className="space-y-2">
                {left.links.map((l) => (
                  <li key={l.label}>
                    <a
                      className="text-[13px] text-white/80 hover:text-white hover:underline"
                      href={l.href}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Middle: Travel + Customer Service */}
            <div className="space-y-8">
              {middle.map((col) => (
                <div key={col.title}>
                  <div className="text-[14px] font-bold mb-3">{col.title}</div>
                  <ul className="space-y-2">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          className="text-[13px] text-white/80 hover:text-white hover:underline"
                          href={l.href}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right: Business */}
            <div>
              <div className="text-[14px] font-bold mb-3">{right.title}</div>
              <ul className="space-y-2">
                {right.links.map((l) => (
                  <li key={l.label}>
                    <a
                      className="text-[13px] text-white/80 hover:text-white hover:underline"
                      href={l.href}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Follow us */}
            <div>
              <div className="text-[14px] font-bold mb-3">{follow.title}</div>
              <ul className="space-y-2">
                {follow.links.map((l) => (
                  <li key={l.label}>
                    <a
                      className="text-[13px] text-white/80 hover:text-white hover:underline"
                      href={l.href}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mobile: stacked accordion */}
          <div className="md:hidden">
            <div className="text-[20px] font-bold tracking-tight mb-4">idealo</div>
            <Accordion type="single" collapsible className="w-full">
              {mobileColumns.map((col) => (
                <AccordionItem
                  key={col.title}
                  value={col.title}
                  className="border-white/10"
                >
                  <AccordionTrigger className="text-left text-[14px] font-bold text-white hover:no-underline">
                    {col.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 pb-2">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <a
                            className="text-[13px] text-white/80 hover:text-white hover:underline"
                            href={l.href}
                          >
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

      {/* Bottom legal row */}
      <div className="border-t border-white/10">
        <div className="container mx-auto max-w-[1280px] px-3 py-5">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] text-white/70">
            <a href="#" className="hover:text-white transition-colors">Imprint</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;