import type { FC } from "react";

const stats = [
  { icon: "school", value: "15,000+", label: "Students Enrolled" },
  { icon: "emoji_events", value: "98%", label: "Placement Rate" },
  { icon: "menu_book", value: "120+", label: "Programs Offered" },
  { icon: "public", value: "45+", label: "Partner Universities" },
];

const Hero: FC = () => {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ background: "var(--md-sys-color-surface)" }}
    >
      <img
        src="/images/campus/7.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, color-mix(in srgb, var(--md-sys-color-primary) 18%, transparent), transparent)",
        }}
      />

      <div
        className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-20 animate-pulse"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--md-sys-color-primary) 60%, transparent), transparent 70%)",
          filter: "blur(80px)",
          animationDuration: "6s",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-8%] w-[500px] h-[500px] rounded-full opacity-15 animate-pulse"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--md-sys-color-secondary) 50%, transparent), transparent 70%)",
          filter: "blur(100px)",
          animationDuration: "8s",
          animationDelay: "2s",
        }}
      />
      <div
        className="absolute top-[40%] right-[15%] w-[300px] h-[300px] rounded-full opacity-10 animate-pulse"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--md-sys-color-primary-container) 80%, transparent), transparent 70%)",
          filter: "blur(60px)",
          animationDuration: "10s",
          animationDelay: "4s",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--md-sys-color-on-surface) 1px, transparent 1px), linear-gradient(90deg, var(--md-sys-color-on-surface) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center gap-10">

        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium tracking-wide"
          style={{
            background: "color-mix(in srgb, var(--md-sys-color-primary-container) 70%, transparent)",
            color: "var(--md-sys-color-on-primary-container)",
            border: "1px solid color-mix(in srgb, var(--md-sys-color-primary) 30%, transparent)",
            backdropFilter: "blur(12px)",
          }}
        >
          <span
            className="material-symbols-rounded"
            style={{ fontSize: "16px", color: "var(--md-sys-color-primary)" }}
          >
            verified
          </span>
          UGC Approved & NAAC Accredited Institution
          <span
            className="material-symbols-rounded"
            style={{ fontSize: "16px", color: "var(--md-sys-color-primary)" }}
          >
            verified
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 max-w-5xl">
          <h1
            className="font-heading text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            <span className="block">Shape Your</span>
            <span
              className="block relative"
              style={{
                color: "var(--md-sys-color-primary)",
                textShadow: "0 0 80px color-mix(in srgb, var(--md-sys-color-primary) 40%, transparent)",
              }}
            >
              Future
            </span>
            <span className="block">With Purpose</span>
          </h1>

          <div
            className="h-1 w-24 rounded-full mt-2"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--md-sys-color-primary), transparent)",
            }}
          />
        </div>

        <p
          className="font-body text-lg md:text-xl max-w-2xl leading-relaxed"
          style={{
            color: "var(--md-sys-color-on-surface)",
            opacity: 0.75,
          }}
        >
          JG University empowers the next generation of leaders with world-class
          education, cutting-edge research, and industry partnerships that open
          doors to limitless opportunities.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <a
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: "var(--md-sys-color-primary)",
              color: "var(--md-sys-color-on-primary)",
              boxShadow: "0 8px 32px color-mix(in srgb, var(--md-sys-color-primary) 40%, transparent)",
            }}
            href="/courses"
          >
            <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
              explore
            </span>
            Explore Programs
            <span
              className="material-symbols-rounded transition-transform duration-300 group-hover:translate-x-1"
              style={{ fontSize: "20px" }}
            >
              arrow_forward
            </span>
          </a>

          <a
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "color-mix(in srgb, var(--md-sys-color-surface-container) 80%, transparent)",
              color: "var(--md-sys-color-on-surface)",
              border: "1px solid color-mix(in srgb, var(--md-sys-color-on-surface) 12%, transparent)",
              backdropFilter: "blur(16px)",
            }}
            href="https://www.youtube.com/watch?v=QuRupPh1kAU"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
              play_circle
            </span>
            Virtual Campus Tour
          </a>
        </div>

        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative flex flex-col items-center gap-3 p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background:
                  "color-mix(in srgb, var(--md-sys-color-surface-container) 60%, transparent)",
                border:
                  "1px solid color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:shadow-md"
                style={{
                  background:
                    "color-mix(in srgb, var(--md-sys-color-primary-container) 80%, transparent)",
                }}
              >
                <span
                  className="material-symbols-rounded"
                  style={{
                    fontSize: "24px",
                    color: "var(--md-sys-color-on-primary-container)",
                  }}
                >
                  {stat.icon}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <span
                  className="font-heading text-3xl font-bold leading-none"
                  style={{ color: "var(--md-sys-color-primary)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="font-body text-sm font-medium leading-tight text-center"
                  style={{
                    color: "var(--md-sys-color-on-surface)",
                    opacity: 0.7,
                  }}
                >
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          className="flex items-center gap-3 mt-4"
          style={{
            color: "var(--md-sys-color-on-surface)",
            opacity: 0.5,
          }}
        >
          <div
            className="h-px w-16"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--md-sys-color-on-surface))",
              opacity: 0.3,
            }}
          />
          <span className="font-body text-xs tracking-widest uppercase font-medium">
            Ranked among Top Universities in India
          </span>
          <div
            className="h-px w-16"
            style={{
              background:
                "linear-gradient(90deg, var(--md-sys-color-on-surface), transparent)",
              opacity: 0.3,
            }}
          />
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--md-sys-color-primary), transparent)",
          opacity: 0.3,
        }}
      />
    </section>
  );
};

export default Hero;
