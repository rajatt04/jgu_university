import type { FC } from "react";

const strengths = [
  {
    icon: "school",
    title: "Academic Excellence",
    description:
      "Rigorous curricula designed by world-class faculty to challenge and inspire every student.",
  },
  {
    icon: "diversity_3",
    title: "Inclusive Community",
    description:
      "A vibrant, diverse campus where every voice is valued and every background celebrated.",
  },
  {
    icon: "science",
    title: "Cutting-Edge Research",
    description:
      "State-of-the-art facilities and partnerships driving innovation across every discipline.",
  },
  {
    icon: "public",
    title: "Global Reach",
    description:
      "International exchange programs and alumni networks spanning more than 80 countries.",
  },
  {
    icon: "workspace_premium",
    title: "Career Outcomes",
    description:
      "Industry-leading placement rates backed by dedicated mentorship and employer partnerships.",
  },
  {
    icon: "volunteer_activism",
    title: "Community Impact",
    description:
      "Service-learning and civic engagement woven into every program to shape responsible leaders.",
  },
];

const stats = [
  { value: "1892", label: "Founded" },
  { value: "42K+", label: "Students" },
  { value: "3,200", label: "Faculty" },
  { value: "180+", label: "Programs" },
];

const About: FC = () => {
  return (
    <section
      style={{ backgroundColor: "var(--md-sys-color-surface)" }}
      className="relative w-full overflow-hidden py-24 px-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, var(--md-sys-color-primary) 0%, transparent 60%), radial-gradient(circle at 80% 70%, var(--md-sys-color-tertiary-container) 0%, transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">

        <div className="mb-20 text-center">
          <p
            className="font-body mb-3 text-sm font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--md-sys-color-primary)" }}
          >
            Our Story
          </p>

          <h2
            className="font-heading mx-auto max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            Shaping Minds.
            <br />
            <span style={{ color: "var(--md-sys-color-primary)" }}>
              Changing Worlds.
            </span>
          </h2>

          <div className="my-8 flex items-center justify-center gap-4">
            <span
              className="h-px w-16 rounded-full"
              style={{ backgroundColor: "var(--md-sys-color-outline-variant)" }}
            />
            <span
              className="material-symbols-rounded text-base"
              style={{ color: "var(--md-sys-color-primary)" }}
            >
              diamond
            </span>
            <span
              className="h-px w-16 rounded-full"
              style={{ backgroundColor: "var(--md-sys-color-outline-variant)" }}
            />
          </div>

          <p
            className="font-body mx-auto max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            For over a century, JG University has stood at the intersection of
            tradition and transformation — cultivating scholars, innovators, and
            leaders who leave an enduring mark on society.
          </p>
        </div>

        <div className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-3xl p-6 text-center transition-transform duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: "var(--md-sys-color-surface-container)",
                border: "1px solid var(--md-sys-color-outline-variant)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, var(--md-sys-color-primary-container), transparent 70%)",
                }}
              />
              <p
                className="font-heading relative text-4xl font-bold tracking-tight"
                style={{ color: "var(--md-sys-color-primary)" }}
              >
                {stat.value}
              </p>
              <p
                className="font-body relative mt-1 text-sm font-medium uppercase tracking-widest"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <div
            className="group relative flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-3xl"
            style={{
              backgroundColor: "var(--md-sys-color-surface-variant)",
              border: "1px solid var(--md-sys-color-outline-variant)",
            }}
          >
            <img
              src="/images/campus/10.jpg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, var(--md-sys-color-primary-container) 0%, var(--md-sys-color-surface-variant) 50%, var(--md-sys-color-tertiary-container) 100%)",
                opacity: 0.4,
              }}
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 39px, var(--md-sys-color-outline) 39px, var(--md-sys-color-outline) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, var(--md-sys-color-outline) 39px, var(--md-sys-color-outline) 40px)",
              }}
            />

            <div
              className="relative z-10 flex flex-col items-center gap-4 transition-transform duration-500 group-hover:scale-105"
            >
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:shadow-[0_0_40px_color-mix(in srgb, var(--md-sys-color-primary) 40%, transparent)]"
                style={{
                  backgroundColor: "rgba(255,255,255,0.15)",
                  border: "1.5px solid rgba(255,255,255,0.35)",
                }}
              >
                <span
                  className="material-symbols-rounded text-5xl"
                  style={{ color: "var(--md-sys-color-on-primary-container)", fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </div>
              <p
                className="font-body text-sm font-semibold uppercase tracking-widest backdrop-blur-sm"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                Watch Our Story
              </p>
            </div>

            <div
              className="absolute bottom-0 left-0 right-0 h-1/3"
              style={{
                background:
                  "linear-gradient(to top, var(--md-sys-color-surface-variant), transparent)",
                opacity: 0.6,
              }}
            />
          </div>
        </div>

        <div className="mb-4 text-center">
          <h3
            className="font-heading text-3xl font-bold tracking-tight md:text-4xl"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            Why JG University
          </h3>
          <p
            className="font-body mt-3 text-base"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            Six pillars that define our commitment to excellence.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{
                backgroundColor: "var(--md-sys-color-surface-container)",
                border: "1px solid var(--md-sys-color-outline-variant)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, var(--md-sys-color-primary-container), transparent 65%)",
                }}
              />

              <div className="relative mb-5 inline-flex">
                <div
                  className="flex h-13 w-13 items-center justify-center rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--md-sys-color-primary-container), var(--md-sys-color-tertiary-container))",
                  }}
                >
                  <span
                    className="material-symbols-rounded text-2xl"
                    style={{
                      color: "var(--md-sys-color-on-primary-container)",
                      fontVariationSettings: "'FILL' 1",
                    }}
                  >
                    {item.icon}
                  </span>
                </div>
              </div>

              <h4
                className="font-heading relative mb-2 text-lg font-bold tracking-tight"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                {item.title}
              </h4>
              <p
                className="font-body relative text-sm leading-relaxed"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {item.description}
              </p>

              <div
                className="relative mt-5 h-px w-full origin-left scale-x-0 rounded-full transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: "var(--md-sys-color-primary)" }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
