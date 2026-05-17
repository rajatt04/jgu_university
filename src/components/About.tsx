"use client";

import { useState, useEffect } from "react";
import type { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

const carouselImages = [
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/slider-thumbnail-1.jpg",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-12.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-1.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-2%20(2).webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-4.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-5.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-8.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/JGYCF.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/JGYCF21.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-9.webp",
  "https://raw.githubusercontent.com/rajatt04/jgu_university/refs/heads/main/public/images/Untitled-10.webp",
];

const About: FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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
            className="group relative aspect-video w-full overflow-hidden rounded-3xl shadow-2xl"
            style={{
              backgroundColor: "var(--md-sys-color-surface-variant)",
              border: "1px solid var(--md-sys-color-outline-variant)",
            }}
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={currentImageIndex}
                src={carouselImages[currentImageIndex]}
                alt="University Life"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 40%)",
              }}
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {carouselImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === currentImageIndex ? "2rem" : "0.5rem",
                    backgroundColor: i === currentImageIndex ? "var(--md-sys-color-primary)" : "rgba(255,255,255,0.5)",
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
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
