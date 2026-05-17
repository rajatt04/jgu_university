import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blogs | JG University",
  description:
    "Read insights, stories, and thought leadership from the JG University community. Articles on education, career, innovation, and campus life.",
};

const blogPosts = [
  {
    title: "Why NEP 2020 is a Game Changer for Indian Higher Education",
    author: "Dr. Aarti Shah",
    date: "March 10, 2026",
    category: "Education Policy",
    excerpt:
      "The National Education Policy 2020 brings transformative changes to India's higher education landscape. Here's what it means for students and educators.",
    image: "menu_book",
  },
  {
    title: "Navigating Your Career Path: Choosing the Right UG Programme",
    author: "Prof. Dinesh Patel",
    date: "February 22, 2026",
    category: "Career Guidance",
    excerpt:
      "Choosing the right undergraduate programme is crucial for your career. Explore factors to consider when making this important decision.",
    image: "signpost",
  },
  {
    title: "The Rise of AI in Business: What MBA Students Need to Know",
    author: "Dr. Hitesh Harwani",
    date: "February 8, 2026",
    category: "Industry Insights",
    excerpt:
      "Artificial Intelligence is reshaping the business world. Future business leaders must understand AI's impact on strategy, operations, and decision-making.",
    image: "smart_toy",
  },
  {
    title: "From Classroom to Boardroom: The Power of Experiential Learning",
    author: "Dr. Namika Patel",
    date: "January 25, 2026",
    category: "Teaching & Learning",
    excerpt:
      "Experiential learning bridges the gap between theory and practice. Discover how hands-on projects prepare students for real-world challenges.",
    image: "handyman",
  },
  {
    title: "Cyber Security Careers: Opportunities in a Digital World",
    author: "Prof. Nilesh Taware",
    date: "January 12, 2026",
    category: "Career Guidance",
    excerpt:
      "With cyber threats on the rise, cyber security professionals are in high demand. Explore career paths and skills needed in this dynamic field.",
    image: "shield",
  },
  {
    title: "Forensic Science: The Intersection of Science and Justice",
    author: "Dr. S Pushpalatha",
    date: "December 28, 2025",
    category: "Academic Insights",
    excerpt:
      "Forensic science plays a critical role in the justice system. Learn about the fascinating world of crime scene investigation and lab analysis.",
    image: "biotech",
  },
];

const categoryAccents: Record<string, string> = {
  "Education Policy": "#7B6B1A",
  "Career Guidance": "#5C6E2E",
  "Industry Insights": "#2E5C6E",
  "Teaching & Learning": "#6E2E5C",
  "Academic Insights": "#6E4A2E",
};

export default function BlogsPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <main
      className="min-h-screen"
      style={{ background: "var(--md-sys-color-surface)" }}
    >
      <section
        className="relative overflow-hidden py-20 px-6"
        style={{
          background:
            "linear-gradient(135deg, var(--md-sys-color-primary) 0%, color-mix(in srgb, var(--md-sys-color-primary) 70%, black) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span className="material-symbols-rounded text-sm" style={{ color: "rgba(255,255,255,0.9)", fontSize: "18px" }}>
              auto_stories
            </span>
            <span
              className="font-body text-sm tracking-widest uppercase font-medium"
              style={{ color: "rgba(255,255,255,0.9)" }}
            >
              JG University Knowledge Hub
            </span>
          </div>
          <h1
            className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-4"
            style={{ color: "var(--md-sys-color-on-primary)" }}
          >
            Insights &amp; Ideas
          </h1>
          <p
            className="font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Thought leadership, academic perspectives, and career guidance from
            the minds shaping JG University.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {["6 Articles", "5 Categories", "Expert Authors"].map((stat) => (
              <div key={stat} className="text-center">
                <p
                  className="font-heading text-2xl font-bold"
                  style={{ color: "var(--md-sys-color-on-primary)" }}
                >
                  {stat.split(" ")[0]}
                </p>
                <p
                  className="font-body text-sm"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {stat.split(" ").slice(1).join(" ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <span
            className="material-symbols-rounded"
            style={{ color: "var(--md-sys-color-primary)", fontSize: "24px" }}
          >
            star
          </span>
          <h2
            className="font-heading text-xl font-bold tracking-wide uppercase"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            Featured Article
          </h2>
        </div>

        <Link href="#" className="group block">
          <div
            className="relative overflow-hidden rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center transition-all duration-500 hover:shadow-2xl"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 12%, var(--md-sys-color-surface)) 0%, color-mix(in srgb, var(--md-sys-color-primary) 6%, var(--md-sys-color-surface)) 100%)",
              border: "1px solid color-mix(in srgb, var(--md-sys-color-primary) 25%, transparent)",
            }}
          >
            <div
              className="shrink-0 w-32 h-32 md:w-48 md:h-48 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, var(--md-sys-color-primary), color-mix(in srgb, var(--md-sys-color-primary) 60%, black))",
              }}
            >
              <span
                className="material-symbols-rounded"
                style={{
                  color: "var(--md-sys-color-on-primary)",
                  fontSize: "72px",
                }}
              >
                {featured.image}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className="font-body text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{
                    background: `color-mix(in srgb, ${categoryAccents[featured.category] ?? "var(--md-sys-color-primary)"} 15%, transparent)`,
                    color: categoryAccents[featured.category] ?? "var(--md-sys-color-primary)",
                    border: `1px solid color-mix(in srgb, ${categoryAccents[featured.category] ?? "var(--md-sys-color-primary)"} 30%, transparent)`,
                  }}
                >
                  {featured.category}
                </span>
                <span
                  className="font-body text-xs"
                  style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                  {featured.date}
                </span>
              </div>

              <h3
                className="font-heading text-2xl md:text-3xl font-bold leading-snug mb-3 transition-colors duration-200 group-hover:underline decoration-2 underline-offset-4"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                {featured.title}
              </h3>

              <p
                className="font-body text-base leading-relaxed mb-6 line-clamp-2"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {featured.excerpt}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "var(--md-sys-color-primary)" }}
                  >
                    <span
                      className="material-symbols-rounded"
                      style={{
                        color: "var(--md-sys-color-on-primary)",
                        fontSize: "16px",
                      }}
                    >
                      person
                    </span>
                  </div>
                  <span
                    className="font-body text-sm font-medium"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    {featured.author}
                  </span>
                </div>

                <span
                  className="inline-flex items-center gap-1 font-body text-sm font-semibold transition-gap duration-200 group-hover:gap-2"
                  style={{ color: "var(--md-sys-color-primary)" }}
                >
                  Read article
                  <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
                    arrow_forward
                  </span>
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center gap-3 mb-8">
          <span
            className="material-symbols-rounded"
            style={{ color: "var(--md-sys-color-primary)", fontSize: "24px" }}
          >
            article
          </span>
          <h2
            className="font-heading text-xl font-bold tracking-wide uppercase"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            More Articles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, index) => (
            <Link href="#" key={index} className="group block h-full">
              <article
                className="relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "var(--md-sys-color-surface-container)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="relative px-6 pt-8 pb-6 flex items-start gap-4"
                  style={{
                    background: `linear-gradient(135deg, color-mix(in srgb, ${categoryAccents[post.category] ?? "var(--md-sys-color-primary)"} 10%, var(--md-sys-color-surface-container)), var(--md-sys-color-surface-container))`,
                  }}
                >
                  <div
                    className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${categoryAccents[post.category] ?? "var(--md-sys-color-primary)"}, color-mix(in srgb, ${categoryAccents[post.category] ?? "var(--md-sys-color-primary)"} 70%, black))`,
                    }}
                  >
                    <span
                      className="material-symbols-rounded"
                      style={{ color: "white", fontSize: "28px" }}
                    >
                      {post.image}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 pt-1">
                    <span
                      className="font-body text-xs font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full inline-block mb-2"
                      style={{
                        background: `color-mix(in srgb, ${categoryAccents[post.category] ?? "var(--md-sys-color-primary)"} 15%, transparent)`,
                        color: categoryAccents[post.category] ?? "var(--md-sys-color-primary)",
                      }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 px-6 pb-6 gap-3">
                  <h3
                    className="font-heading text-base font-bold leading-snug group-hover:underline decoration-2 underline-offset-2 transition-colors duration-200 line-clamp-2"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    {post.title}
                  </h3>

                  <p
                    className="font-body text-sm leading-relaxed line-clamp-3 flex-1"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {post.excerpt}
                  </p>

                  <div
                    className="pt-4 mt-auto flex items-center justify-between"
                    style={{
                      borderTop: "1px solid var(--md-sys-color-outline-variant)",
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="material-symbols-rounded shrink-0"
                        style={{
                          color: "var(--md-sys-color-on-surface-variant)",
                          fontSize: "16px",
                        }}
                      >
                        person
                      </span>
                      <span
                        className="font-body text-xs font-medium truncate"
                        style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                      >
                        {post.author}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <span
                        className="material-symbols-rounded"
                        style={{
                          color: "var(--md-sys-color-on-surface-variant)",
                          fontSize: "14px",
                        }}
                      >
                        calendar_today
                      </span>
                      <span
                        className="font-body text-xs"
                        style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                      >
                        {post.date}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${categoryAccents[post.category] ?? "var(--md-sys-color-primary)"}, transparent)`,
                  }}
                />
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="py-16 px-6"
        style={{
          background: "var(--md-sys-color-surface-container-low)",
          borderTop: "1px solid var(--md-sys-color-outline-variant)",
        }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <span
            className="material-symbols-rounded mb-4 block"
            style={{ color: "var(--md-sys-color-primary)", fontSize: "40px" }}
          >
            mark_email_unread
          </span>
          <h2
            className="font-heading text-2xl md:text-3xl font-bold mb-3"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            Stay in the Loop
          </h2>
          <p
            className="font-body text-base leading-relaxed mb-8"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            Get the latest articles, academic insights, and campus stories
            delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-xl font-body text-sm outline-none transition-all duration-200 focus:ring-2"
              style={{
                background: "var(--md-sys-color-surface)",
                border: "1px solid var(--md-sys-color-outline)",
                color: "var(--md-sys-color-on-surface)",
                "--tw-ring-color": "var(--md-sys-color-primary)",
              } as React.CSSProperties}
            />
            <button
              className="px-6 py-3 rounded-xl font-body text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95 whitespace-nowrap"
              style={{
                background: "var(--md-sys-color-primary)",
                color: "var(--md-sys-color-on-primary)",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
