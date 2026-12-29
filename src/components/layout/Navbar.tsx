import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Courses", path: "/courses" },
  { name: "Results", path: "/results" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showResultsHint, setShowResultsHint] = useState(false);

  useEffect(() => {
    const alreadySeen = window.localStorage.getItem("edus-results-hint-seen");
    if (alreadySeen) return;
    const showTimer = window.setTimeout(() => setShowResultsHint(true), 1100);
    const hideTimer = window.setTimeout(() => {
      setShowResultsHint(false);
      window.localStorage.setItem("edus-results-hint-seen", "yes");
    }, 8500);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const closeHint = () => {
    setShowResultsHint(false);
    window.localStorage.setItem("edus-results-hint-seen", "yes");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101D32]/95 shadow-[0_8px_30px_rgba(8,18,34,.16)] backdrop-blur-xl">
      <div className="site-container">
        <div className="flex h-[76px] items-center justify-between">
          <Link to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-3" aria-label="eduS Home">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1 shadow-md ring-1 ring-white/20">
              <img src="/images/edus-logo.webp" alt="eduS Education" className="h-full w-full rounded-xl object-contain" />
            </div>
            <div className="leading-tight">
              <span className="block text-[25px] font-extrabold tracking-tight text-white">eduS</span>
              <span className="mt-0.5 block text-[9px] font-bold tracking-[1.8px] text-edus-gold">LEARN. GROW. ACHIEVE.</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <div key={item.path} className="relative">
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={item.path === "/results" ? closeHint : undefined}
                  className={({ isActive }) => `relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 ${isActive ? "bg-white/10 text-edus-gold" : "text-white/80 hover:bg-white/10 hover:text-white"} ${item.path === "/results" && showResultsHint ? "results-nav-pulse" : ""}`}
                >
                  {item.name}
                </NavLink>
                {item.path === "/results" && showResultsHint && (
                  <div className="results-hint absolute right-0 top-[calc(100%+15px)] z-[60] w-[255px] rounded-2xl border border-edus-gold/30 bg-white p-4 text-left text-edus-navy shadow-[0_16px_45px_rgba(5,15,30,.2)]">
                    <button onClick={closeHint} aria-label="Dismiss results tip" className="absolute right-2 top-2 rounded-full p-1 text-slate-400 hover:bg-slate-100"><X size={14} /></button>
                    <div className="flex items-center gap-2 text-edus-gold"><Sparkles size={17} /><span className="text-[10px] font-extrabold tracking-widest">REAL STUDENT ACHIEVEMENTS</span></div>
                    <p className="mt-2 pr-2 text-sm font-bold leading-5">Curious about our students' achievements?</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Take a look at the Results gallery.</p>
                    <span className="absolute -top-2 right-8 h-4 w-4 rotate-45 border-l border-t border-edus-gold/30 bg-white" />
                  </div>
                )}
              </div>
            ))}
            <Link to="/courses" className="ml-3 inline-flex items-center gap-2 rounded-full bg-edus-gold px-5 py-3 text-xs font-extrabold text-edus-navy shadow-gold transition hover:-translate-y-0.5 hover:bg-[#E0C58F]">
              Explore Courses <ArrowUpRight size={16} />
            </Link>
          </nav>

          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10 lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 pb-5 pt-3 lg:hidden" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === "/"} onClick={() => { closeMenu(); if (item.path === "/results") closeHint(); }} className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-white/10 text-edus-gold" : "text-white/85 hover:bg-white/10"}`}>
                {item.name}
              </NavLink>
            ))}
            <Link to="/courses" onClick={closeMenu} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-edus-gold px-5 py-3 text-sm font-extrabold text-edus-navy">Explore Courses <ArrowUpRight size={17} /></Link>
          </nav>
        )}
      </div>
    </header>
  );
}
