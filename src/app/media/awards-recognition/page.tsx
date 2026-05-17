import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Awards & Recognition | JG University",
  description: "JG University's awards, accreditations, and recognitions. Celebrating excellence in education, research, and community service.",
};

const awards = [
  {
    title: "Best Emerging University in Gujarat",
    org: "Education World Higher Education Rankings",
    year: "2026",
    icon: "emoji_events",
  },
  {
    title: "UGC Recognition under Section 2(f)",
    org: "University Grants Commission",
    year: "2023",
    icon: "verified",
  },
  {
    title: "NAAC Accredited Institution",
    org: "National Assessment and Accreditation Council",
    year: "2024",
    icon: "star",
  },
  {
    title: "Best Industry-Academia Collaboration",
    org: "Gujarat Education Summit",
    year: "2025",
    icon: "handshake",
  },
  {
    title: "Excellence in Research & Innovation",
    org: "ASSOCHAM",
    year: "2025",
    icon: "biotech",
  },
  {
    title: "ISO 9001:2015 Certified",
    org: "Quality Management System",
    year: "2024",
    icon: "verified",
  },
  {
    title: "Best Campus Infrastructure Award",
    org: "Education Today",
    year: "2025",
    icon: "apartment",
  },
  {
    title: "Outstanding Contribution to Community Service",
    org: "Rotary International District 3050",
    year: "2025",
    icon: "volunteer_activism",
  },
];

export default function AwardsRecognitionPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--md-sys-color-background)", color: "var(--md-sys-color-on-background)" }}>
      <section className="relative overflow-hidden py-24 px-6" style={{ background: "linear-gradient(135deg, var(--md-sys-color-primary) 0%, rgb(76 70 14) 60%, rgb(60 55 10) 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.25)" }}>
            <span className="material-symbols-rounded text-sm" style={{ color: "var(--md-sys-color-on-primary)", fontSize: "18px" }}>military_tech</span>
            <span className="font-body text-sm font-medium tracking-widest uppercase" style={{ color: "var(--md-sys-color-on-primary)" }}>
              Recognition & Excellence
            </span>
          </div>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: "var(--md-sys-color-on-primary)" }}>
            Awards &<br />Recognition
          </h1>
          <p className="font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--md-sys-color-on-primary)", opacity: 0.85 }}>
            Celebrating excellence in education, research, innovation, and community service.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[{ value: "8+", label: "Awards Won" }, { value: "4", label: "Accreditations" }, { value: "3+", label: "Years of Excellence" }].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-4xl font-bold" style={{ color: "var(--md-sys-color-on-primary)" }}>{stat.value}</div>
                <div className="font-body text-sm uppercase tracking-widest mt-1" style={{ color: "var(--md-sys-color-on-primary)", opacity: 0.7 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="material-symbols-rounded" style={{ color: "var(--md-sys-color-primary)", fontSize: "28px" }}>emoji_events</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold" style={{ color: "var(--md-sys-color-on-surface)" }}>Prestigious Awards</h2>
            </div>
            <p className="font-body text-base max-w-xl mx-auto" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              Each award reflects the dedication, innovation, and impact of our entire university community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award) => (
              <div
                key={award.title}
                className="group relative rounded-3xl p-6 flex flex-col items-center text-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{
                  backgroundColor: "var(--md-sys-color-surface-container)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(90deg, var(--md-sys-color-primary), var(--md-sys-color-tertiary))" }} />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "var(--md-sys-color-primary-container)" }}>
                  <span className="material-symbols-rounded" style={{ color: "var(--md-sys-color-on-primary-container)", fontSize: "24px" }}>{award.icon}</span>
                </div>
                <h3 className="font-heading text-sm font-bold leading-snug" style={{ color: "var(--md-sys-color-on-surface)" }}>{award.title}</h3>
                <p className="font-body text-xs leading-relaxed" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>{award.org}</p>
                <span className="font-body text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: "var(--md-sys-color-secondary-container)", color: "var(--md-sys-color-on-secondary-container)" }}>
                  {award.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: "var(--md-sys-color-surface-container-low)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="material-symbols-rounded" style={{ color: "var(--md-sys-color-primary)", fontSize: "28px" }}>verified</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold" style={{ color: "var(--md-sys-color-on-surface)" }}>Accreditations & Affiliations</h2>
            </div>
            <p className="font-body text-base max-w-xl mx-auto" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              Recognized by nationally and internationally respected bodies for quality and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[{ title: "UGC Approved", desc: "Recognized by University Grants Commission under Section 2(f) of the UGC Act, 1956." },
              { title: "NAAC Accredited", desc: "Accredited by National Assessment and Accreditation Council with a commendable grade." },
              { title: "ISO Certified", desc: "ISO 9001:2015 certified for quality management systems and processes." },
              { title: "Member of AIU", desc: "Active member of the Association of Indian Universities for academic collaboration." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl p-7 flex items-start gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: "var(--md-sys-color-surface)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                  boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
                }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--md-sys-color-tertiary-container)" }}>
                  <span className="material-symbols-rounded" style={{ color: "var(--md-sys-color-on-tertiary-container)", fontSize: "22px" }}>verified</span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold leading-tight mb-1" style={{ color: "var(--md-sys-color-on-surface)" }}>{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center" style={{ background: "linear-gradient(135deg, var(--md-sys-color-primary-container) 0%, var(--md-sys-color-secondary-container) 100%)" }}>
        <div className="max-w-2xl mx-auto">
          <span className="material-symbols-rounded mb-4 block" style={{ color: "var(--md-sys-color-primary)", fontSize: "48px" }}>stars</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--md-sys-color-on-surface)" }}>Committed to Excellence</h2>
          <p className="font-body text-base leading-relaxed" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
            These recognitions inspire us to keep raising the bar — in education, research, and community impact. Our pursuit of excellence is ongoing.
          </p>
        </div>
      </section>
    </main>
  );
}
