import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import type { AppSection } from "../types/history";
import type { UiDictionary } from "../data/translations";

interface TopNavProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  t: UiDictionary;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  t,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppSection; label: string }[] = [
    { id: "academy", label: t.navAcademy },
    { id: "research", label: t.navResearch },
    { id: "practice", label: t.navPractice },
    { id: "jobs", label: t.navJobs },
    { id: "historian", label: t.navHistorian },
  ];

  const handleSelect = (section: AppSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F2040] text-[#F9F7F2] border-b border-[#1E355E]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="text-left font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F9F7F2] hover:text-[#DFB65C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFB65C]"
        >
          {t.brandTitle}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFB65C] ${
                  isActive
                    ? "text-[#DFB65C]"
                    : "text-[#D9E0EC] hover:text-[#FFFFFF]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C99A3B] transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect("portfolio")}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFB65C] ${
              activeSection === "portfolio"
                ? "bg-[#DFB65C] text-[#0F2040]"
                : "bg-[#B5892E] text-[#FFFFFF] hover:bg-[#C99A3B]"
            }`}
          >
            {t.navPortfolio}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-[#F9F7F2] hover:bg-[#19305C] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#13284E] border-t border-[#213B6B] px-4 py-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleSelect("home")}
            className={`text-left px-3 py-2.5 rounded-md text-sm font-medium ${
              activeSection === "home"
                ? "bg-[#0F2040] text-[#DFB65C]"
                : "text-[#E6ECF5]"
            }`}
          >
            Home Overview
          </button>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`text-left px-3 py-2.5 rounded-md text-sm font-medium ${
                activeSection === item.id
                  ? "bg-[#0F2040] text-[#DFB65C]"
                  : "text-[#E6ECF5]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
