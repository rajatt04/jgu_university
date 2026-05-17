"use client";

import Link from "next/link";
import { useState } from "react";

export default function CTA() {
  const [applyHovered, setApplyHovered] = useState(false);
  const [viewHovered, setViewHovered] = useState(false);

  return (
    <section
      style={{
        background: `linear-gradient(135deg, var(--md-sys-color-primary) 0%, color-mix(in srgb, var(--md-sys-color-primary) 70%, black) 50%, color-mix(in srgb, var(--md-sys-color-primary) 40%, black) 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
      className="w-full py-24 px-6"
    >
      <div
        style={{
          position: "absolute",
          top: "-120px",
          left: "-80px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "color-mix(in srgb, var(--md-sys-color-primary-container) 18%, transparent)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          right: "-60px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "color-mix(in srgb, var(--md-sys-color-tertiary) 12%, transparent)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "200px",
          borderRadius: "50%",
          background: "color-mix(in srgb, var(--md-sys-color-secondary) 8%, transparent)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, color-mix(in srgb, var(--md-sys-color-on-primary) 4%, transparent) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-8">

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "color-mix(in srgb, var(--md-sys-color-primary-container) 22%, transparent)",
            border: "1px solid color-mix(in srgb, var(--md-sys-color-primary-container) 35%, transparent)",
            borderRadius: "100px",
            padding: "8px 20px",
            backdropFilter: "blur(12px)",
          }}
        >
          <span
            className="material-symbols-rounded"
            style={{
              color: "var(--md-sys-color-primary-container)",
              fontSize: "18px",
            }}
          >
            how_to_reg
          </span>
          <span
            className="font-body text-sm font-semibold tracking-wide"
            style={{ color: "var(--md-sys-color-primary-container)" }}
          >
            Admissions Open 2026-27
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <h2
            className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
            style={{ color: "var(--md-sys-color-on-primary)" }}
          >
            Ready to Shape{" "}
            <span style={{ color: "var(--md-sys-color-primary-container)" }}>
              Your Future?
            </span>
          </h2>
          <p
            className="font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{
              color: "color-mix(in srgb, var(--md-sys-color-on-primary) 80%, transparent)",
            }}
          >
            Join JG University and become part of a legacy that has been nurturing talent and shaping careers for over six decades.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link href="/admission">
            <button
              onMouseEnter={() => setApplyHovered(true)}
              onMouseLeave={() => setApplyHovered(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: applyHovered
                  ? "color-mix(in srgb, var(--md-sys-color-primary-container) 92%, black)"
                  : "var(--md-sys-color-primary-container)",
                color: "var(--md-sys-color-on-primary-container)",
                border: "none",
                borderRadius: "100px",
                padding: "16px 32px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(0.2, 0, 0, 1)",
                boxShadow: applyHovered
                  ? "0 8px 32px color-mix(in srgb, var(--md-sys-color-primary-container) 40%, transparent)"
                  : "0 4px 16px color-mix(in srgb, var(--md-sys-color-primary-container) 25%, transparent)",
                transform: applyHovered ? "translateY(-2px) scale(1.02)" : "translateY(0) scale(1)",
              }}
              className="font-body"
            >
              Apply Now
              <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
                arrow_forward
              </span>
            </button>
          </Link>

          <Link href="/courses">
            <button
              onMouseEnter={() => setViewHovered(true)}
              onMouseLeave={() => setViewHovered(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: viewHovered
                  ? "color-mix(in srgb, var(--md-sys-color-on-primary) 14%, transparent)"
                  : "color-mix(in srgb, var(--md-sys-color-on-primary) 8%, transparent)",
                color: "var(--md-sys-color-on-primary)",
                border: "1.5px solid color-mix(in srgb, var(--md-sys-color-on-primary) 30%, transparent)",
                borderRadius: "100px",
                padding: "16px 32px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(0.2, 0, 0, 1)",
                backdropFilter: "blur(8px)",
                transform: viewHovered ? "translateY(-2px)" : "translateY(0)",
              }}
              className="font-body"
            >
              <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
                school
              </span>
              View Programmes
            </button>
          </Link>
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: "640px",
            marginTop: "8px",
            background: "color-mix(in srgb, var(--md-sys-color-on-primary) 6%, transparent)",
            border: "1px solid color-mix(in srgb, var(--md-sys-color-on-primary) 12%, transparent)",
            borderRadius: "24px",
            backdropFilter: "blur(16px)",
            padding: "24px 32px",
          }}
        >
          <p
            className="font-body text-xs font-semibold uppercase tracking-widest mb-5"
            style={{
              color: "color-mix(in srgb, var(--md-sys-color-on-primary) 50%, transparent)",
            }}
          >
            Get in Touch
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 sm:divide-x items-center justify-around">

            <a
              href="tel:+917567756758"
              className="flex items-center gap-3 font-body text-sm font-medium sm:px-6 group"
              style={{
                color: "color-mix(in srgb, var(--md-sys-color-on-primary) 85%, transparent)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--md-sys-color-on-primary)")}
              onMouseLeave={e => (e.currentTarget.style.color = "color-mix(in srgb, var(--md-sys-color-on-primary) 85%, transparent)")}
            >
              <span
                className="material-symbols-rounded"
                style={{
                  fontSize: "20px",
                  color: "var(--md-sys-color-primary-container)",
                  flexShrink: 0,
                }}
              >
                call
              </span>
              +91 7567 756758
            </a>

            <a
              href="mailto:connect@jguni.in"
              className="flex items-center gap-3 font-body text-sm font-medium sm:px-6"
              style={{
                color: "color-mix(in srgb, var(--md-sys-color-on-primary) 85%, transparent)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--md-sys-color-on-primary)")}
              onMouseLeave={e => (e.currentTarget.style.color = "color-mix(in srgb, var(--md-sys-color-on-primary) 85%, transparent)")}
            >
              <span
                className="material-symbols-rounded"
                style={{
                  fontSize: "20px",
                  color: "var(--md-sys-color-primary-container)",
                  flexShrink: 0,
                }}
              >
                mail
              </span>
              connect@jguni.in
            </a>

            <div
              className="flex items-center gap-3 font-body text-sm font-medium sm:px-6"
              style={{
                color: "color-mix(in srgb, var(--md-sys-color-on-primary) 85%, transparent)",
              }}
            >
              <span
                className="material-symbols-rounded"
                style={{
                  fontSize: "20px",
                  color: "var(--md-sys-color-primary-container)",
                  flexShrink: 0,
                }}
              >
                location_on
              </span>
              Ahmedabad, Gujarat
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
