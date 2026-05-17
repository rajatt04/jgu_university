import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Activities | JG University",
  description: "Explore student life at JG University. Cultural events, sports, clubs, and extracurricular activities that shape well-rounded graduates.",
};

const activities = [
  {
    title: "Annual Cultural Fest &mdash; JG Utsav",
    desc: "A three-day extravaganza of music, dance, drama, and art featuring competitions, celebrity performances, and cultural showcases.",
    icon: "celebration",
  },
  {
    title: "Sports & Athletics",
    desc: "State-of-the-art sports facilities including cricket ground, basketball courts, indoor games, and annual sports meets.",
    icon: "sports",
  },
  {
    title: "Student Clubs & Societies",
    desc: "From coding clubs to literary societies, photography circles to entrepreneurship cells, there&apos;s something for everyone.",
    icon: "diversity_3",
  },
  {
    title: "Community Service Initiatives",
    desc: "Regular outreach programs including village adoption, teaching drives, environmental campaigns, and health awareness camps.",
    icon: "volunteer_activism",
  },
  {
    title: "Industrial Visits & Tours",
    desc: "Organized visits to leading companies and industries to provide real-world exposure and practical learning experiences.",
    icon: "map",
  },
  {
    title: "Workshops & Seminars",
    desc: "Regular guest lectures, skill-development workshops, and seminars by industry experts and academic leaders.",
    icon: "workshops",
  },
  {
    title: "Debate & Quiz Competitions",
    desc: "Inter-college and intra-college debate, quiz, and elocution competitions to sharpen analytical and communication skills.",
    icon: "stadia_controller",
  },
  {
    title: "Annual Tech Fest &mdash; Technovate",
    desc: "A technology festival featuring hackathons, coding challenges, robotics competitions, and innovation showcases.",
    icon: "terminal",
  },
];

export default function StudentActivitiesPage() {
  return (
    <>
      <section
        className="relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32"
        style={{ background: "linear-gradient(135deg, var(--md-sys-color-primary) 0%, color-mix(in srgb, var(--md-sys-color-primary) 85%, black) 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px), radial-gradient(circle at 60% 80%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px, 90px 90px, 45px 45px",
          }}
        />
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
          style={{ background: "var(--md-sys-color-on-primary)" }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-10"
          style={{ background: "var(--md-sys-color-on-primary)" }}
        />
        <div className="relative container mx-auto px-4 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: "color-mix(in srgb, var(--md-sys-color-on-primary) 15%, transparent)",
              color: "var(--md-sys-color-on-primary)",
              border: "1px solid color-mix(in srgb, var(--md-sys-color-on-primary) 25%, transparent)",
            }}
          >
            <span className="material-symbols-rounded text-sm" style={{ fontSize: "14px" }}>school</span>
            Campus Life
          </div>
          <h1
            className="text-4xl md:text-6xl font-bold mb-5 font-heading leading-tight"
            style={{ color: "var(--md-sys-color-on-primary)" }}
          >
            Student Activities
          </h1>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-body"
            style={{ color: "color-mix(in srgb, var(--md-sys-color-on-primary) 75%, transparent)" }}
          >
            Life at JG University goes beyond the classroom. Discover a vibrant campus filled with opportunities to learn, lead, and grow.
          </p>
          <div className="flex justify-center gap-8 mt-10">
            {[["8+", "Active Clubs"], ["500+", "Events/Year"], ["95%", "Participation"]].map(([stat, label]) => (
              <div key={label} className="text-center">
                <p
                  className="text-2xl md:text-3xl font-bold font-heading"
                  style={{ color: "var(--md-sys-color-on-primary)" }}
                >
                  {stat}
                </p>
                <p
                  className="text-xs mt-0.5 font-body"
                  style={{ color: "color-mix(in srgb, var(--md-sys-color-on-primary) 65%, transparent)" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ background: "var(--md-sys-color-surface)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-4xl font-bold font-heading mb-3"
              style={{ color: "var(--md-sys-color-on-surface)" }}
            >
              Everything You Need to Thrive
            </h2>
            <p
              className="text-sm md:text-base max-w-xl mx-auto font-body"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              A rich calendar of activities designed to build skills, friendships, and memories.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((a, i) => (
              <div
                key={a.title}
                className="group relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                style={{
                  background: "var(--md-sys-color-surface-container-low)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 5%, transparent), color-mix(in srgb, var(--md-sys-color-secondary) 5%, transparent))",
                  }}
                />
                <div className="relative">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: i % 2 === 0
                        ? "var(--md-sys-color-primary-container)"
                        : "var(--md-sys-color-secondary-container)",
                    }}
                  >
                    <span
                      className="material-symbols-rounded"
                      style={{
                        color: i % 2 === 0
                          ? "var(--md-sys-color-on-primary-container)"
                          : "var(--md-sys-color-on-secondary-container)",
                        fontSize: "24px",
                      }}
                    >
                      {a.icon}
                    </span>
                  </div>
                  <h3
                    className="font-heading text-sm font-bold mb-2 leading-snug"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                    dangerouslySetInnerHTML={{ __html: a.title }}
                  />
                  <p
                    className="text-sm leading-relaxed font-body"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {a.desc}
                  </p>
                  <div
                    className="mt-4 flex items-center gap-1 text-xs font-semibold font-body opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: "var(--md-sys-color-primary)" }}
                  >
                    Learn more
                    <span className="material-symbols-rounded" style={{ fontSize: "14px" }}>arrow_forward</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ background: "var(--md-sys-color-surface-container-lowest)" }}
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-2 font-body"
                style={{ color: "var(--md-sys-color-primary)" }}
              >
                What&apos;s On
              </p>
              <h2
                className="text-2xl md:text-4xl font-bold font-heading"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                Upcoming Events
              </h2>
            </div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold font-body transition-colors"
              style={{
                background: "var(--md-sys-color-primary-container)",
                color: "var(--md-sys-color-on-primary-container)",
              }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>calendar_month</span>
              View Full Calendar
            </div>
          </div>

          <div className="space-y-3">
            {[
              { month: "Apr", day: "15", title: "Inter-College Debate Championship", venue: "Auditorium" },
              { month: "May", day: "10", title: "Annual Sports Meet 2026", venue: "Sports Complex" },
              { month: "Jun", day: "05", title: "Environment Day Campaign", venue: "Campus" },
              { month: "Jul", day: "20", title: "Industry Visit &mdash; IBM", venue: "IBM Ahmedabad" },
            ].map((e, i) => (
              <div
                key={e.title}
                className="group flex items-center gap-5 p-5 rounded-2xl transition-all duration-300 hover:-translate-x-1"
                style={{
                  background: "var(--md-sys-color-surface)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center shrink-0"
                  style={{
                    background: i === 0
                      ? "var(--md-sys-color-primary)"
                      : "var(--md-sys-color-surface-container-high)",
                  }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider font-body"
                    style={{
                      color: i === 0
                        ? "var(--md-sys-color-on-primary)"
                        : "var(--md-sys-color-primary)",
                    }}
                  >
                    {e.month}
                  </p>
                  <p
                    className="text-2xl font-bold leading-none font-heading"
                    style={{
                      color: i === 0
                        ? "var(--md-sys-color-on-primary)"
                        : "var(--md-sys-color-on-surface)",
                    }}
                  >
                    {e.day}
                  </p>
                </div>

                <div
                  className="w-px h-10 shrink-0"
                  style={{ background: "var(--md-sys-color-outline-variant)" }}
                />

                <div className="flex-1 min-w-0">
                  <h3
                    className="font-heading font-bold text-sm md:text-base truncate"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                    dangerouslySetInnerHTML={{ __html: e.title }}
                  />
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="material-symbols-rounded"
                      style={{ color: "var(--md-sys-color-on-surface-variant)", fontSize: "14px" }}
                    >
                      location_on
                    </span>
                    <p
                      className="text-xs font-body"
                      style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                      {e.venue}
                    </p>
                  </div>
                </div>

                <div
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "var(--md-sys-color-primary-container)" }}
                >
                  <span
                    className="material-symbols-rounded"
                    style={{ color: "var(--md-sys-color-on-primary-container)", fontSize: "16px" }}
                  >
                    arrow_forward
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
