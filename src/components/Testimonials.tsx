"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. The faculty members were more than just teachers; they served as mentors who supported and guided us at every step.",
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    image: "/images/jigar-dan.jpg",
  },
  {
    quote:
      "I am honored to share my experience as an alumnus of JG. My time at JG was one of my most fulfilling and life-changing experiences. The faculty members are highly experienced and dedicated.",
    name: "Parth Rupareliya",
    role: "Art Director",
    image: "/images/parth-ruparelia.jpg",
  },
  {
    quote:
      "My education at JG has played a pivotal role in shaping my career as a Technical Head at TATA Consultancy Services. The BCA program provided me with a strong foundation in IT.",
    name: "Yatendra Sinh Joddha",
    role: "Technical Lead, TCS",
    image: "/images/yatendra.jpg",
  },
  {
    quote:
      "My education at JG has been instrumental in shaping my career. The comprehensive academic program and exceptional faculty provided me with a solid grounding in my chosen field.",
    name: "Sumit Khurana",
    role: "General Manager, Ahmedabad Mirror",
    image: "/images/sumit-khurana.jpg",
  },
  {
    quote:
      "The Management programme offers cutting-edge course design, top-notch industry teachers, and hands-on experience projects. I was encouraged to uncover skills I had no idea I possessed.",
    name: "Krishna Soni",
    role: "Assistant Manager, ICICI Bank",
    image: "/images/krishna-soni.jpg",
  },
  {
    quote:
      "I am immensely appreciative of the knowledge and experiences I acquired while attending JG. The emphasis on practical learning through projects allowed me to use my skills.",
    name: "Disha Thaker",
    role: "Project Associate, Cognizant",
    image: "/images/disha-thaker.jpg",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => setActiveIndex(index);

  return (
    <section
      id="testimonials"
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: "var(--md-sys-color-surface)" }}
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, var(--md-sys-color-primary) 0%, transparent 60%), radial-gradient(circle at 80% 20%, var(--md-sys-color-primary) 0%, transparent 50%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{
              background: "var(--md-sys-color-tertiary-container)",
              color: "var(--md-sys-color-on-tertiary-container)",
            }}
          >
            <span className="material-symbols-rounded text-base" style={{ fontSize: "1rem" }}>
              record_voice_over
            </span>
            Alumni Voices
          </div>

          <h2
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-5"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            Stories That{" "}
            <span
              className="relative inline-block"
              style={{
                color: "var(--md-sys-color-primary)",
                textShadow: "0 0 60px color-mix(in srgb, var(--md-sys-color-primary) 30%, transparent)",
              }}
            >
              Inspire Excellence
              <span
                className="absolute -bottom-2 left-0 w-full h-1 rounded-full opacity-50"
                style={{
                  background: "linear-gradient(90deg, var(--md-sys-color-primary), transparent)",
                }}
              />
            </span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div
            className="relative rounded-[2rem] overflow-hidden"
            style={{
              background: "var(--md-sys-color-surface-container-lowest)",
              border: "1px solid var(--md-sys-color-outline-variant)",
              boxShadow:
                "0 2px 4px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06), 0 24px 48px rgba(0,0,0,0.04)",
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem]"
              style={{
                background:
                  "linear-gradient(90deg, var(--md-sys-color-primary), rgb(180 160 30), var(--md-sys-color-primary))",
              }}
            />

            <div className="p-8 sm:p-14">
              <div className="flex items-start justify-between mb-6">
                <span
                  className="material-symbols-rounded select-none"
                  style={{
                    fontSize: "4.5rem",
                    color: "var(--md-sys-color-primary)",
                    opacity: 0.15,
                    lineHeight: 1,
                  }}
                >
                  format_quote
                </span>

                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() =>
                      setActiveIndex(
                        (prev) =>
                          (prev - 1 + testimonials.length) % testimonials.length
                      )
                    }
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer"
                    style={{
                      border: "1px solid var(--md-sys-color-outline-variant)",
                      background: "transparent",
                      color: "var(--md-sys-color-on-surface-variant)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "var(--md-sys-color-surface-container-high)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }}
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: "1.2rem" }}>
                      chevron_left
                    </span>
                  </button>
                  <button
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % testimonials.length)
                    }
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer"
                    style={{
                      border: "1px solid var(--md-sys-color-outline-variant)",
                      background: "transparent",
                      color: "var(--md-sys-color-on-surface-variant)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "var(--md-sys-color-surface-container-high)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }}
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: "1.2rem" }}>
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              <div className="relative min-h-[200px]">
                {testimonials.map((t, i) => (
                  <div
                    key={i}
                    className={`transition-all duration-500 absolute w-full ${
                      i === activeIndex
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <p
                      className="font-body text-lg sm:text-xl leading-relaxed mb-10"
                      style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="relative shrink-0">
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-14 h-14 rounded-full object-cover"
                          style={{
                            border: "2px solid var(--md-sys-color-primary)",
                            boxShadow: "0 0 0 3px color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent)",
                          }}
                        />
                        <div
                          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: "var(--md-sys-color-primary)" }}
                        >
                          <span
                            className="material-symbols-rounded text-white"
                            style={{ fontSize: "0.7rem" }}
                          >
                            star
                          </span>
                        </div>
                      </div>

                      <div>
                        <p
                          className="font-heading text-base font-semibold tracking-tight"
                          style={{ color: "var(--md-sys-color-on-surface)" }}
                        >
                          {t.name}
                        </p>
                        <p
                          className="font-body text-sm mt-0.5"
                          style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        >
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="px-8 sm:px-14 py-5 flex items-center justify-between"
              style={{
                borderTop: "1px solid var(--md-sys-color-outline-variant)",
                background: "var(--md-sys-color-surface-container-low)",
              }}
            >
              <p
                className="font-body text-xs tracking-wider uppercase"
                style={{ color: "var(--md-sys-color-outline)" }}
              >
                {activeIndex + 1} / {testimonials.length}
              </p>

              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: i === activeIndex ? "2rem" : "0.375rem",
                      background:
                        i === activeIndex
                          ? "var(--md-sys-color-primary)"
                          : "var(--md-sys-color-outline-variant)",
                    }}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            className="absolute -bottom-4 left-8 right-8 h-8 rounded-b-[2rem] -z-10 blur-sm opacity-30"
            style={{
              background: "var(--md-sys-color-primary)",
            }}
          />
        </div>
      </div>
    </section>
  );
}