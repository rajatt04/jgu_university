"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Programmes",
    href: "/courses",
    mega: [
      {
        title: "Undergraduate",
        items: [
          { label: "BBA | BBA (Hons)", href: "/courses/bba" },
          { label: "B.Com | B.Com (Hons)", href: "/courses/bcom" },
          { label: "BCA | BCA (Hons)", href: "/courses/bca" },
          { label: "B.Tech - CSE", href: "/courses/b-tech" },
          { label: "B.Tech - IT", href: "/courses/b-tech-it" },
          { label: "B.Tech - AI & ML", href: "/courses/b-tech-cse-ai-ml" },

          { label: "LL.B.", href: "/courses/llb" },
        ],
      },
      {
        title: "Postgraduate",
        items: [
          { label: "MBA", href: "/courses/mba" },
          { label: "M.Com (Hons)", href: "/courses/mcom" },
          { label: "MCA", href: "/courses/mca" },
          { label: "M.Sc. Cyber Security", href: "/courses/msc-cyber" },
          { label: "M.Sc. Forensic Science", href: "/courses/msc-forensic" },
          { label: "Integrated MSc IT", href: "/courses/imsc-it" },
          { label: "M.A. (Aviation & Hospitality)", href: "/courses/mahtm-aviation-hospitality-travel-management" },
        ],
      },
      {
        title: "Doctoral & Certificates",
        items: [
          { label: "Ph.D (Management)", href: "/courses/doctoral-programmes" },
          { label: "Ph.D (Commerce)", href: "/courses/doctoral-programmes" },
          { label: "Ph.D (Computing)", href: "/courses/doctoral-programmes" },
          { label: "Certificate Courses", href: "/courses" },
          { label: "Metaverse", href: "/courses/metaverse" },
          { label: "Data Science & AI-ML", href: "/courses/data-science-ai-ml-deep-learning" },
        ],
      },
    ],
  },
  { label: "Faculty", href: "/faculty" },
  { label: "Campus", href: "/campus" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "Career", href: "/career" },
  { label: "Media", href: "/media/news", mega: [
    { title: "Media Coverage", items: [
      { label: "News", href: "/media/news" },
      { label: "Blogs", href: "/media/blogs" },
    ]},
    { title: "Campus Life", items: [
      { label: "Student Activities", href: "/media/student-activities" },
      { label: "Initiatives by JGUNI", href: "/media/initiatives-by-jguni" },
    ]},
    { title: "Achievements", items: [
      { label: "Awards & Recognition", href: "/media/awards-recognition" },
    ]},
  ]},
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const theme = saved === "dark" ? "dark" : "light";
    document.documentElement.className = theme;
    setIsDark(theme === "dark");
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.className = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const solid = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-300 ${
        solid
          ? "bg-surface border-b border-outline-variant/40 shadow-m3-2"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] lg:h-20">
          <Link href="/" className="flex items-center gap-2.5 group">
            <svg viewBox="0 0 228 263" className={`w-8 h-9 shrink-0 transition-all duration-300 group-hover:scale-105 ${
                solid ? "" : isDark ? "[&_.eml-gold]:stroke-white [&_.eml-red]:stroke-white/80 [&_.eml-dg]:fill-white [&_.eml-dr]:fill-white/80" : ""
              }`}>
              <style>{`.eml-gold{stroke:rgb(143,76,56);fill:none;stroke-width:4}.eml-red{stroke:rgb(186,26,26);fill:none;stroke-width:4}.eml-dg{fill:rgb(143,76,56)}.eml-dr{fill:rgb(108,93,47)}`}</style>
              <g transform="translate(-86,-263)">
                <path className="eml-gold" d="M182.286,314.714H163.429a11.364,11.364,0,0,0-10.6,7.952c-2.667,8.083,4.333,14.5,9.083,14.5s-23.917.4-23.917.4-11.937.366-11.917,11.679,14.1,12.125,10.06,12.179c-6.83,1.259-14.821,3.914-21.226,12.238A31.32,31.32,0,0,0,110,383.188a46.649,46.649,0,0,0-1.937,11.438"/>
                <path className="eml-gold" d="M135,361h36s4.979.333,8.333,3.417,3.573,8.177,3.573,8.177.219,5.031-3.156,8.323a19.007,19.007,0,0,1-8.25,4.333"/>
                <path className="eml-gold" d="M147.5,388.5H122.25a23.9,23.9,0,0,0-14.75,7c-6.25,6.583-6.333,12-6.5,16s1.75,11.25,7.667,16.667A20.928,20.928,0,0,0,116.875,433c6.317,1.883,13.813.875,13.813.875"/>
                <path className="eml-gold" d="M194.5,399.875s-.906,6-4.125,9.25-8.75,3.75-8.75,3.75h-33.5a11.926,11.926,0,0,0-10.75,9.813,11.325,11.325,0,0,0,2.813,9.875c3.019,3.217,7.938,4.188,7.938,4.188"/>
                <path className="eml-gold" d="M112.75,431s-3.5,7.917,3.917,18.75a28.083,28.083,0,0,0,18.917,11.917h31.583s8.167-.167,12.25-3.583S183.5,448,183.5,448"/>
                <path className="eml-gold" d="M135,461.25s-5.562,1.5-8,4.75-2.687,6.063-2.125,8.313A11.284,11.284,0,0,0,129.833,482c3.9,2.813,12.417,2,12.417,2"/>
                <path className="eml-red" d="M142.25,485.5s1,26.333,27.625,24.25,24.625-25.5,24.625-25.5v-202"/>
                <path className="eml-gold" d="M204,400.375s.906,5.823,4.25,9.042,9,3.333,9,3.333l38,.25a13.132,13.132,0,0,1,7.167,3.333c2.813,2.875,4.083,8.417,4.083,8.417"/>
                <path className="eml-red" d="M225.813,460.469s-6.344.188-10.25-4.687a11.784,11.784,0,0,1-2.625-9.75,12.857,12.857,0,0,1,3.875-6.656,12.7,12.7,0,0,1,7-2.937H243.5s5.094.953,8.063,3.938,3.813,8,3.813,8v37.75s-.156,11.167-6.875,17.042a26.855,26.855,0,0,1-20,6.458c-5.312-.5-10.875-1.5-17.375-8s-7-15.458-7-15.458L204,304.25s.375-7.875,7.667-15.75,18.458-7.25,18.458-7.25,10.375,0,17.542,7.25a29.26,29.26,0,0,1,7.833,16.833v32.833"/>
                <path className="eml-gold" d="M214.75,326.625a14.609,14.609,0,0,1,3-8.125,12.678,12.678,0,0,1,7.5-3.875h10.375s4.031.375,6.344,2.719a12.687,12.687,0,0,1,3.406,6.625,11.3,11.3,0,0,1-2.344,9.281c-3.156,4.219-8.594,4.031-8.594,4.031l25.5.281a11.662,11.662,0,0,1,8.406,3.156,13.216,13.216,0,0,1,3.75,8.531s-.062,4.75-2.844,7.813-8,4.438-8,4.438"/>
                <path className="eml-gold" d="M289.75,394.848a40.009,40.009,0,0,0-1.375-11.285,34.431,34.431,0,0,0-5.062-9.75,40.067,40.067,0,0,0-9.875-8.5,39.559,39.559,0,0,0-12.187-4.062h-35.5a10.655,10.655,0,0,0-7.437,3.75,11.905,11.905,0,0,0,0,15.875,15.579,15.579,0,0,0,8.5,4.688"/>
                <path className="eml-gold" d="M250,388.375h25.25s9.125.875,15.25,6.875,6.688,15.25,6.688,15.25.063,9.25-5.75,16-16.187,8-16.187,8"/>
                <path className="eml-gold" d="M285.75,431.375A28.451,28.451,0,0,1,281,450.417c-6.333,9.083-18.25,11.208-18.25,11.208H241"/>
                <path className="eml-gold" d="M264.625,461.625a13.028,13.028,0,0,1,6.844,4.688,12.482,12.482,0,0,1,2.063,7.781,11.816,11.816,0,0,1-4.219,7.188,12.033,12.033,0,0,1-8.146,2.552H228.833"/>
              </g>
              <g className="eml-dg">
                <circle cx="10" cy="10" r="5" transform="translate(91 47)"/>
                <circle cx="5" cy="5" r="5" transform="translate(73 70)"/>
                <circle cx="5" cy="5" r="5" transform="translate(80 117)"/>
                <circle cx="5" cy="5" r="5" transform="translate(56 120)"/>
                <circle cx="5" cy="5" r="5" transform="translate(40 166)"/>
                <circle cx="5" cy="5" r="5" transform="translate(58 168)"/>
                <circle cx="5" cy="5" r="5" transform="translate(93 181)"/>
                <circle cx="5" cy="5" r="5" transform="translate(150 194)"/>
                <circle cx="5" cy="5" r="5" transform="translate(184 166)"/>
                <circle cx="5" cy="5" r="5" transform="translate(175 157)"/>
                <circle cx="5" cy="5" r="5" transform="translate(159 120)"/>
                <circle cx="5" cy="5" r="5" transform="translate(136 117)"/>
                <circle cx="5" cy="5" r="5" transform="translate(144 69)"/>
                <circle cx="5" cy="5" r="5" transform="translate(124 58)"/>
                <circle cx="5" cy="5" r="5" transform="translate(139 216)"/>
              </g>
              <g className="eml-dr">
                <circle cx="5" cy="5" r="5" transform="translate(103 15)"/>
                <circle cx="5" cy="5" r="5" transform="translate(52 216)"/>
                <circle cx="5" cy="5" r="5" transform="translate(135 193)"/>
              </g>
            </svg>
            <div className="hidden sm:flex sm:flex-col sm:leading-tight">
              <span className={`font-heading text-base font-bold tracking-tight ${solid ? "text-primary" : isDark ? "text-white" : "text-on-surface"}`}>
                JG
              </span>
              <span className={`text-[10px] font-medium tracking-wide -mt-0.5 ${solid ? "text-secondary" : isDark ? "text-white/70" : "text-on-surface-variant"}`}>
                University
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.mega && setOpenMega(link.label)}
                onMouseLeave={() => link.mega && setOpenMega(null)}
              >
                <Link
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    solid
                      ? "text-on-surface hover:text-primary hover:bg-primary-container/40"
                      : isDark
                        ? "text-white/85 hover:text-white hover:bg-white/15"
                        : "text-on-surface hover:text-primary hover:bg-primary-container/40"
                  }`}
                >
                  {link.label}
                  {link.mega && (
                    <span className="material-symbols-rounded align-middle text-lg ml-1">
                      expand_more
                    </span>
                  )}
                </Link>
                {link.mega && openMega === link.label && (
                  <div className="absolute top-full left-0 w-[640px] bg-surface rounded-2xl shadow-m3-4 p-6 grid grid-cols-3 gap-6 animate-scale-in origin-top-left" style={{ border: "1px solid var(--md-sys-color-outline-variant)" }}>
                    {link.mega.map((col) => (
                      <div key={col.title}>
                        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
                          {col.title}
                        </p>
                        <ul className="space-y-2">
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                className="text-sm text-on-surface-variant hover:text-primary hover:translate-x-1 transition-all duration-200 block"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button
              onClick={toggleTheme}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ${
                solid
                  ? "text-on-surface-variant hover:text-primary hover:bg-primary-container/40"
                  : isDark
                    ? "text-white/70 hover:text-white hover:bg-white/15"
                    : "text-on-surface-variant hover:text-primary hover:bg-primary-container/40"
              }`}
              aria-label="Toggle theme"
            >
              <span className="material-symbols-rounded">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>
            <Link
              href="/admission"
              className={`ml-2 px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 shadow-m3-2 hover:shadow-m3-3 ${
                solid
                  ? "bg-primary text-white hover:bg-primary/90"
                  : isDark
                    ? "bg-white text-primary hover:bg-white/90"
                    : "bg-primary text-white hover:bg-primary/90"
              }`}
            >
              Apply Now
            </Link>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
              solid ? "hover:bg-surface-variant" : isDark ? "hover:bg-white/15" : "hover:bg-surface-variant"
            }`}
            aria-label="Toggle menu"
          >
            <span className={`material-symbols-rounded ${solid ? "text-on-surface" : isDark ? "text-white" : "text-on-surface"}`}>
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface border-t border-outline-variant animate-slide-up max-h-[80vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.mega ? (
                  <>
                    <button
                      onClick={() => setOpenMega(openMega === link.label ? null : link.label)}
                      className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-on-surface rounded-xl hover:bg-primary-container/40 transition-colors"
                    >
                      {link.label}
                      <span className="material-symbols-rounded text-lg transition-transform duration-200" style={{ transform: openMega === link.label ? 'rotate(180deg)' : '' }}>
                        expand_more
                      </span>
                    </button>
                    {openMega === link.label && (
                      <div className="ml-4 space-y-1 pb-2">
                        {link.mega.map((col) => (
                          <div key={col.title} className="mb-3">
                            <p className="px-4 py-1 text-xs font-semibold tracking-widest uppercase text-primary">
                              {col.title}
                            </p>
                            {col.items.map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="block px-4 py-2 text-sm text-on-surface-variant rounded-lg hover:bg-primary-container/30 transition-colors"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-on-surface rounded-xl hover:bg-primary-container/40 transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="flex items-center gap-3 mt-3">
              <Link
                href="/admission"
                className="flex-1 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-full text-center"
              >
                Apply Now
              </Link>
              <button
                onClick={toggleTheme}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors"
                aria-label="Toggle theme"
              >
                <span className="material-symbols-rounded">
                  {isDark ? "light_mode" : "dark_mode"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
