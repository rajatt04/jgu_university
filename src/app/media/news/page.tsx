"use client";

import Link from "next/link";

const newsItems = [
  { title: "JG University Signed MoU with IBM for AI Research Lab", date: "March 15, 2026", category: "Academic", excerpt: "JG University has signed a Memorandum of Understanding with IBM to establish a state-of-the-art AI Research Lab on campus, providing students with hands-on experience in artificial intelligence and machine learning." },
  { title: "JG University Ranks Among Top 10 Universities in Gujarat", date: "February 28, 2026", category: "Achievement", excerpt: "JG University has been ranked among the top 10 private universities in Gujarat by the Education World Higher Education Rankings 2026." },
  { title: "Annual Cultural Fest JG Utsav 2026 Concludes with Grand Success", date: "February 10, 2026", category: "Events", excerpt: "The three-day annual cultural festival JG Utsav 2026 witnessed participation from over 5,000 students across 50+ colleges with competitions, performances, and workshops." },
  { title: "New B.Tech Programme in AI and Data Science Launched", date: "January 20, 2026", category: "Academic", excerpt: "JG University launches a new B.Tech programme in Artificial Intelligence and Data Science for the 2026-27 academic year, in response to growing industry demand." },
  { title: "Faculty Development Programme on NEP 2020 Held", date: "January 5, 2026", category: "Faculty", excerpt: "A week-long Faculty Development Programme on implementing National Education Policy 2020 was organized with resource persons from leading institutions." },
  { title: "JG University Hosts National Level Hackathon CodeFest 2026", date: "December 18, 2025", category: "Events", excerpt: "CodeFest 2026, a 48-hour national level hackathon, saw 200+ teams competing to solve real-world challenges using technology." },
];

const categories = ["All", "Academic", "Achievement", "Events", "Faculty"];

const categoryIconMap: Record<string, string> = {
  Academic: "school",
  Achievement: "emoji_events",
  Events: "celebration",
  Faculty: "group",
};

const categoryColorMap: Record<string, string> = {
  Academic: "var(--md-sys-color-primary)",
  Achievement: "var(--md-sys-color-tertiary)",
  Events: "var(--md-sys-color-secondary)",
  Faculty: "var(--md-sys-color-error)",
};

export default function NewsPage() {
  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "var(--md-sys-color-surface)", color: "var(--md-sys-color-on-surface)" }}
    >
      <section
        className="relative overflow-hidden px-6 py-24 md:py-36"
        style={{
          background: "linear-gradient(135deg, rgb(104 95 18 / 0.92) 0%, rgb(62 57 11 / 0.97) 50%, rgb(28 26 5 / 1) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, rgb(255 230 100 / 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgb(200 180 50 / 0.3) 0%, transparent 40%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgb(104 95 18 / 0.6), transparent)" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span
              className="material-symbols-rounded text-4xl"
              style={{ color: "rgb(255 230 100 / 0.85)" }}
            >
              newspaper
            </span>
            <span
              className="font-heading text-xs uppercase tracking-[0.3em] font-semibold"
              style={{ color: "rgb(255 230 100 / 0.7)" }}
            >
              JG University
            </span>
          </div>

          <h1
            className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-6"
            style={{ color: "rgb(255 245 200)" }}
          >
            Latest News &amp;
            <br />
            <span style={{ color: "rgb(255 220 80)" }}>Updates</span>
          </h1>

          <p
            className="font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "rgb(220 210 160 / 0.85)" }}
          >
            Stay informed about campus events, achievements, and announcements from across JG University.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            {[
              { icon: "article", label: `${newsItems.length} Stories` },
              { icon: "category", label: `${categories.length - 1} Categories` },
              { icon: "update", label: "Updated Regularly" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  className="material-symbols-rounded text-base"
                  style={{ color: "rgb(255 220 80 / 0.7)" }}
                >
                  {icon}
                </span>
                <span
                  className="font-body text-sm"
                  style={{ color: "rgb(220 210 160 / 0.75)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="sticky top-0 z-40 px-6 py-4 backdrop-blur-md border-b"
        style={{
          backgroundColor: "color-mix(in srgb, var(--md-sys-color-surface) 85%, transparent)",
          borderColor: "var(--md-sys-color-outline-variant)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="material-symbols-rounded text-sm mr-1"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              filter_list
            </span>
            {categories.map((cat) => (
              <span
                key={cat}
                className="font-body text-sm font-medium px-4 py-1.5 rounded-full"
                style={{
                  backgroundColor: cat === "All" ? "var(--md-sys-color-primary)" : "var(--md-sys-color-surface-container-high)",
                  color: cat === "All" ? "var(--md-sys-color-on-primary)" : "var(--md-sys-color-on-surface-variant)",
                  border: cat === "All" ? "none" : "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                {cat !== "All" && (
                  <span className="material-symbols-rounded text-xs align-middle mr-1" style={{ fontSize: "14px" }}>
                    {categoryIconMap[cat]}
                  </span>
                )}
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((item, index) => (
              <article
                key={item.title}
                className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: "var(--md-sys-color-surface-container)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                  boxShadow: "0 2px 8px rgb(0 0 0 / 0.06)",
                  animationDelay: `${index * 60}ms`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgb(104 95 18 / 0.18)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--md-sys-color-primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgb(0 0 0 / 0.06)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--md-sys-color-outline-variant)";
                }}
              >
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: categoryColorMap[item.category] ?? "var(--md-sys-color-primary)" }}
                />

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${categoryColorMap[item.category] ?? "var(--md-sys-color-primary)"} 12%, transparent)`,
                        color: categoryColorMap[item.category] ?? "var(--md-sys-color-primary)",
                      }}
                    >
                      <span className="material-symbols-rounded" style={{ fontSize: "13px" }}>
                        {categoryIconMap[item.category] ?? "label"}
                      </span>
                      {item.category}
                    </span>

                    <span
                      className="font-body text-xs"
                      style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                      {item.date}
                    </span>
                  </div>

                  <h2
                    className="font-heading text-base font-semibold leading-snug mb-3 group-hover:underline decoration-1 underline-offset-2"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    {item.title}
                  </h2>

                  <p
                    className="font-body text-sm leading-relaxed flex-1"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {item.excerpt}
                  </p>

                  <div className="mt-5 pt-4 border-t flex items-center justify-between" style={{ borderColor: "var(--md-sys-color-outline-variant)" }}>
                    <Link
                      href="#"
                      className="inline-flex items-center gap-1.5 font-body text-sm font-semibold transition-colors duration-150"
                      style={{ color: "var(--md-sys-color-primary)" }}
                    >
                      Read more
                      <span className="material-symbols-rounded text-base transition-transform duration-150 group-hover:translate-x-0.5" style={{ fontSize: "16px" }}>
                        arrow_forward
                      </span>
                    </Link>

                    <div className="flex items-center gap-1" style={{ color: "var(--md-sys-color-outline)" }}>
                      <span className="material-symbols-rounded" style={{ fontSize: "14px" }}>calendar_today</span>
                      <span className="font-body text-xs">{item.date.split(" ")[2] ?? item.date}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
      </section>

      <section
        className="mx-6 mb-16 rounded-2xl px-8 py-10 max-w-5xl md:mx-auto"
        style={{
          background: "linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 8%, var(--md-sys-color-surface)), color-mix(in srgb, var(--md-sys-color-primary) 4%, var(--md-sys-color-surface)))",
          border: "1px solid var(--md-sys-color-outline-variant)",
        }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "var(--md-sys-color-primary)", color: "var(--md-sys-color-on-primary)" }}
            >
              <span className="material-symbols-rounded text-2xl">notifications</span>
            </div>
            <div>
              <h3
                className="font-heading text-lg font-bold mb-1"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                Stay in the Loop
              </h3>
              <p
                className="font-body text-sm leading-relaxed max-w-sm"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                Subscribe to receive the latest news and announcements from JG University directly in your inbox.
              </p>
            </div>
          </div>

          <Link
            href="#"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 flex-shrink-0"
            style={{
              backgroundColor: "var(--md-sys-color-primary)",
              color: "var(--md-sys-color-on-primary)",
              boxShadow: "0 4px 16px rgb(104 95 18 / 0.3)",
            }}
          >
            <span className="material-symbols-rounded text-base" style={{ fontSize: "18px" }}>mail</span>
            Subscribe to Updates
          </Link>
        </div>
      </section>
    </main>
  );
}
