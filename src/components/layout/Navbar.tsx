import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Megaphone } from 'lucide-react';
import { CONFERENCE_INFO } from '../../data/conference';
import { CONFIG } from '../../data/config';
import { CTAButton } from '../common/CTAButton';

interface NavItem {
  name: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: "About", href: "#about" },
  { name: "Dates", href: "#dates" },
  { name: "Tracks", href: "#tracks" },
  { name: "Speaker", href: "#speakers" },
  { name: "Author Info", href: "#author-info" },
  { name: "Submission", href: "#submission" },
  { name: "Registration", href: "#registration" },
  { name: "Publication", href: "#publication" },
  { name: "Committee", href: "#committee" },
  { name: "Contact", href: "#contact" }
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm'
          : 'bg-navy-950/90 backdrop-blur-md border-b border-white/10'
      }`}
    >
      {/* Scrolling Announcement Banner */}
      <div className="marquee-wrapper w-full h-11 bg-gradient-to-r from-[#b8963e] via-[#e2c268] to-[#b8963e] text-[#091322] overflow-hidden flex items-center border-b border-[#8c6f24]/50 shadow-[0_2px_12px_rgba(201,168,76,0.35)]">
        <div className="marquee-mask w-full overflow-hidden">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 px-10 text-sm sm:text-[15px] font-semibold tracking-wide whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#091322] text-[#f3d688] text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f3d688] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e8c872]" />
                      </span>
                      <Megaphone className="w-3.5 h-3.5 text-[#e8c872] shrink-0" />
                      Notice
                    </span>
                    <span className="text-[#091322]">
                      Submission deadline has been extended till{' '}
                      <strong className="font-extrabold underline decoration-[#091322]/40 underline-offset-4">
                        15th January 2027
                      </strong>
                      .
                    </span>
                    <span className="text-[#091322]/50 ml-4">✦</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1480px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between gap-6 h-[68px] lg:h-[72px]">
          
          {/* Logo & Identity */}
          <a
            href="#hero"
            className="flex items-center gap-3 focus:outline-none shrink-0"
          >
            <img
              src="/main_logo.png"
              alt="SNSECT 2027 Conference Logo"
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className={`text-base lg:text-[17px] font-extrabold tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-slate-900' : 'text-white'
              }`}>
                {CONFERENCE_INFO.shortTitle}
                <span className={`hidden xl:inline font-semibold text-xs ml-2 tracking-[0.05em] ${
                  isScrolled ? 'text-[#b8963e]' : 'text-[#e8c872]'
                }`}>
                  · 11–12 March 2027
                </span>
              </span>
              <span className={`text-[11px] font-normal hidden md:block leading-tight mt-0.5 transition-colors duration-300 ${
                isScrolled ? 'text-slate-600' : 'text-slate-300'
              }`}>
                SNS College of Technology, Coimbatore
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-0.5 flex-1 justify-center">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3 xl:px-3.5 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.07em] rounded-lg transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? isScrolled
                        ? 'text-[#b8963e] bg-amber-50/90 shadow-xs border border-[#c9a84c]/40 font-bold'
                        : 'text-[#f3d688] bg-white/10 shadow-sm border border-[#c9a84c]/30 font-bold'
                      : isScrolled
                        ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-100 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-white/10 font-semibold'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={CONFIG.REGISTRATION_URL === '#' ? '#registration' : CONFIG.REGISTRATION_URL}
              target={CONFIG.REGISTRATION_URL === '#' ? undefined : '_blank'}
              rel={CONFIG.REGISTRATION_URL === '#' ? undefined : 'noopener noreferrer'}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-sm ${
                isScrolled
                  ? 'text-[#b8963e] hover:text-[#97782c] hover:bg-amber-50/80 border border-[#c9a84c] bg-white'
                  : 'text-[#f3d688] hover:text-white hover:bg-white/15 border border-[#c9a84c]/50'
              }`}
            >
              Register
            </a>
            <a
              href={CONFIG.SUBMISSION_URL === '#' ? '#submission' : CONFIG.SUBMISSION_URL}
              target={CONFIG.SUBMISSION_URL === '#' ? undefined : '_blank'}
              rel={CONFIG.SUBMISSION_URL === '#' ? undefined : 'noopener noreferrer'}
              className="px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider bg-[#c9a84c] hover:bg-[#e8c872] text-slate-950 rounded-lg transition-all shadow-md hover:scale-105"
            >
              Submit Paper
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={CONFIG.SUBMISSION_URL === '#' ? '#submission' : CONFIG.SUBMISSION_URL}
              target={CONFIG.SUBMISSION_URL === '#' ? undefined : '_blank'}
              rel={CONFIG.SUBMISSION_URL === '#' ? undefined : 'noopener noreferrer'}
              className="sm:hidden px-3 py-1.5 text-xs font-bold rounded-md bg-[#b8963e] text-slate-950"
            >
              Submit
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md border focus:outline-none transition-colors duration-200 ${
                isScrolled
                  ? 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-300'
                  : 'bg-navy-900 text-slate-300 hover:text-white border-white/10'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bg-navy-950 border-b border-white/10 shadow-2xl max-h-[85vh] overflow-y-auto z-50">
          <div className="px-4 pt-3 pb-6 space-y-1 bg-navy-950">
            <div className="p-3 mb-2 rounded-md bg-navy-900 border border-white/10 text-xs">
              <p className="font-bold text-white">{CONFERENCE_INFO.shortTitle}</p>
              <p className="text-slate-300 mt-0.5">{CONFERENCE_INFO.datesText} · {CONFERENCE_INFO.venue}</p>
            </div>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={closeMobileMenu}
                className="flex items-center justify-between px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors"
              >
                <span>{item.name}</span>
                <ChevronRight className="w-4 h-4 text-[#c9a84c]" />
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-white/10 grid grid-cols-2 gap-2">
              <a
                href={CONFIG.REGISTRATION_URL === '#' ? '#registration' : CONFIG.REGISTRATION_URL}
                onClick={closeMobileMenu}
                className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-center border border-[#c9a84c]/50 text-[#f3d688] bg-white/5 rounded-lg"
                target={CONFIG.REGISTRATION_URL === '#' ? undefined : '_blank'}
                rel={CONFIG.REGISTRATION_URL === '#' ? undefined : 'noopener noreferrer'}
              >
                Register
              </a>
              <a
                href={CONFIG.SUBMISSION_URL === '#' ? '#submission' : CONFIG.SUBMISSION_URL}
                onClick={closeMobileMenu}
                className="px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-center bg-[#c9a84c] text-slate-950 rounded-lg shadow-md"
                target={CONFIG.SUBMISSION_URL === '#' ? undefined : '_blank'}
                rel={CONFIG.SUBMISSION_URL === '#' ? undefined : 'noopener noreferrer'}
              >
                Submit Paper
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
