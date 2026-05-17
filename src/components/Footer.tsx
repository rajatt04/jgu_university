"use client";

import { useState } from "react";

const footerSections = [
  {
    title: "School of Management",
    links: [
      "BBA (Hons)",
      "iMBA - Integrated BBA + MBA",
      "MBA",
      "BBA - International Trade and Finance",
      "Masters in International Trade and Finance",
    ],
  },
  {
    title: "School of Computing and IT",
    links: [
      "BCA (Hons)",
      "iMCA - Integrated BCA + MCA",
      "iMSc (IT)",
      "MCA",
      "MCA - AI and Full Stack Development",
    ],
  },
  {
    title: "School of Engineering",
    links: [
      "B.Tech - Computer Science",
      "B.Tech - Information Technology",
      "B.Tech - AI and Data Science",
      "B.Tech - AI and Machine Learning",
      "B.Tech - Computer Engineering",
    ],
  },
  {
    title: "Quick Links",
    links: [
      "About Us",
      "Faculty Members",
      "Our Leaders",
      "Campus",
      "Career",
      "Contact Us",
    ],
  },
];

const socialLinks = [
  { name: "Facebook", icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", href: "#" },
  { name: "Instagram", icon: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z", href: "#" },
  { name: "X", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", href: "#" },
  { name: "LinkedIn", icon: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zm-11.96-9.23A1.69 1.69 0 0 0 6.87 7.6a1.69 1.69 0 0 0-1.57 2.22 1.69 1.69 0 0 0 1.67 1.21l.08-.01a1.69 1.69 0 0 0 1.49-1.67M5.56 17.5h2.79v-8.37H5.56z", href: "#" },
  { name: "YouTube", icon: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14c-1.87-.5-9.38-.5-9.38-.5s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12c0 1.92.17 3.84.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14c.33-1.97.5-3.89.5-5.81a31.6 31.6 0 0 0-.5-5.81M9.55 15.57V8.43L15.82 12z", href: "#" },
];

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  return (
    <footer
      style={{
        background: "var(--md-sys-color-surface-container)",
        borderTop: "1px solid var(--md-sys-color-outline-variant)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 py-16">

          <div className="lg:col-span-1 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "var(--md-sys-color-primary)" }}
                >
                  <span className="font-heading font-bold text-sm tracking-wide" style={{ color: "var(--md-sys-color-on-primary)" }}>
                    JG
                  </span>
                </div>
                <div>
                  <p className="font-heading text-lg font-bold tracking-wide leading-tight" style={{ color: "var(--md-sys-color-on-surface)" }}>
                    JG University
                  </p>
                  <p className="font-body text-[10px] tracking-widest uppercase mt-0.5" style={{ color: "var(--md-sys-color-primary)" }}>
                    Knowledge Beyond Books
                  </p>
                </div>
              </div>
              <p className="font-body text-sm leading-relaxed" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                UGC approved University sponsored by the ASIA Charitable Trust, nurturing talent since 1965.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="material-symbols-rounded text-base"
                style={{ color: "var(--md-sys-color-primary)", fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <div>
                <p className="font-heading text-[10px] font-semibold tracking-wide" style={{ color: "var(--md-sys-color-on-surface)" }}>
                  UGC Approved
                </p>
                <p className="font-body text-xs leading-relaxed mt-0.5" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                  Recognized by the University Grants Commission
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  onMouseEnter={() => setHoveredSocial(s.name)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200"
                  style={{
                    background: hoveredSocial === s.name
                      ? "var(--md-sys-color-primary-container)"
                      : "color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent)",
                    color: hoveredSocial === s.name
                      ? "var(--md-sys-color-on-primary-container)"
                      : "var(--md-sys-color-on-surface-variant)",
                  }}
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h3
                  className="font-heading text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "var(--md-sys-color-on-surface)" }}
                >
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-sm transition-colors duration-150"
                        style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface-variant)";
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="py-6 flex flex-col md:flex-row md:items-center gap-6"
          style={{ borderTop: "1px solid var(--md-sys-color-outline-variant)" }}
        >
          <div className="flex items-start gap-3">
            <span
              className="material-symbols-rounded text-lg mt-0.5 shrink-0"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              location_on
            </span>
            <span className="font-body text-sm leading-relaxed" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              ASIA Campus, Drive In Rd, Thaltej,<br />Ahmedabad - 380054
            </span>
          </div>
          <div className="hidden md:block w-px h-5 shrink-0" style={{ background: "var(--md-sys-color-outline-variant)" }} />
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-rounded text-lg shrink-0"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              mail
            </span>
            <a
              href="mailto:connect@jguni.in"
              className="font-body text-sm transition-colors duration-150"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface-variant)";
              }}
            >
              connect@jguni.in
            </a>
          </div>
          <div className="hidden md:block w-px h-5 shrink-0" style={{ background: "var(--md-sys-color-outline-variant)" }} />
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-rounded text-lg shrink-0"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              call
            </span>
            <a
              href="tel:+917567756758"
              className="font-body text-sm transition-colors duration-150"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface-variant)";
              }}
            >
              +91 7567 7567 58 / 59
            </a>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--md-sys-color-outline-variant)" }}>
          <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="font-body text-sm" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              Copyright &copy; 2026 JG University. All Rights Reserved.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="font-body text-sm transition-colors duration-150"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface-variant)"; }}
              >
                Terms &amp; Conditions
              </a>
              <span className="font-body text-sm" style={{ color: "var(--md-sys-color-outline)" }}>&middot;</span>
              <a
                href="#"
                className="font-body text-sm transition-colors duration-150"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface-variant)"; }}
              >
                Privacy Policy
              </a>
              <span className="font-body text-sm" style={{ color: "var(--md-sys-color-outline)" }}>&middot;</span>
              <a
                href="#"
                className="font-body text-sm transition-colors duration-150"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--md-sys-color-on-surface-variant)"; }}
              >
                Mandatory Disclosure
              </a>
            </div>
          </div>
          <div
            className="py-4 flex items-center justify-center"
            style={{ borderTop: "1px solid var(--md-sys-color-outline-variant)" }}
          >
            <p className="font-heading text-xl font-bold" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              Built with ❤︎ in Surat By Piyush
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}