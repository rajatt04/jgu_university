import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admission Open 2026-27 | JG University",
  description: "Apply now for admissions at JG University. Register for 2026-27 academic year.",
};

export default function AdmissionPage() {
  return (
    <>
      <section
        className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
        style={{ background: "linear-gradient(135deg, var(--md-sys-color-primary) 0%, rgb(80,73,14) 60%, rgb(60,55,10) 100%)" }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-1 left-0 right-0 h-16"
          style={{
            background: "linear-gradient(to bottom, transparent, var(--md-sys-color-background, #fffbf0))",
          }}
        />
        <div className="relative container mx-auto px-6 text-center" style={{ color: "var(--md-sys-color-on-primary, #fff)" }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-body mb-6 backdrop-blur-sm" style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)" }}>
            <span className="material-symbols-rounded text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
              notifications_active
            </span>
            Applications Now Open
          </div>
          <h1
            className="text-4xl md:text-6xl font-bold mb-4 tracking-tight"
            style={{ fontFamily: "var(--font-heading, 'Unbounded', sans-serif)", color: "#fff" }}
          >
            Admission Open 2026-27
          </h1>
          <p
            className="text-base md:text-lg max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "rgba(255,255,255,0.75)" }}
          >
            Take the first step towards a brighter future. Register now for the 2026-27 academic year at JG University.
          </p>
        </div>
      </section>

      <section className="py-20" style={{ background: "var(--md-sys-color-background, #fffbf0)" }}>
        <div className="container mx-auto px-6 max-w-2xl">
          <div
            className="rounded-3xl overflow-hidden shadow-xl"
            style={{ background: "var(--md-sys-color-surface, #fffff8)", border: "1px solid var(--md-sys-color-outline-variant, #e0dcc8)" }}
          >
            <div
              className="px-8 pt-10 pb-6 text-center"
              style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--md-sys-color-primary) 6%, transparent) 0%, transparent 100%)" }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: "var(--md-sys-color-primary)", boxShadow: "0 4px 20px color-mix(in srgb, var(--md-sys-color-primary) 35%, transparent)" }}
              >
                <span
                  className="material-symbols-rounded text-3xl"
                  style={{ color: "#fff", fontVariationSettings: "'FILL' 1" }}
                >
                  assignment
                </span>
              </div>
              <h2
                className="text-2xl md:text-3xl font-bold mb-1"
                style={{ fontFamily: "var(--font-heading, 'Unbounded', sans-serif)", color: "var(--md-sys-color-primary)" }}
              >
                How to Apply
              </h2>
              <p
                className="text-sm"
                style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "var(--md-sys-color-on-surface-variant, #6b6340)" }}
              >
                Four simple steps to begin your journey
              </p>
            </div>

            <div className="px-8 pb-2 space-y-3">
              {[
                {
                  icon: "edit_note",
                  step: "1",
                  text: "Fill out the online application form with your personal and academic details.",
                },
                {
                  icon: "upload_file",
                  step: "2",
                  text: "Upload the required documents (mark sheets, ID proof, photographs).",
                },
                {
                  icon: "payments",
                  step: "3",
                  text: "Pay the application fee online through our secure payment gateway.",
                },
                {
                  icon: "event_available",
                  step: "4",
                  text: "Appear for the entrance test / counseling as per the schedule communicated.",
                },
              ].map(({ icon, step, text }) => (
                <div
                  key={step}
                  className="flex items-start gap-4 rounded-2xl px-5 py-4 transition-colors"
                  style={{
                    background: "var(--md-sys-color-surface-container-lowest, #fffff8)",
                    border: "1px solid var(--md-sys-color-outline-variant, #e8e4d0)",
                  }}
                >
                  <div className="shrink-0 flex flex-col items-center gap-1 pt-0.5">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                      style={{
                        background: "var(--md-sys-color-primary)",
                        color: "#fff",
                        fontFamily: "var(--font-heading, 'Unbounded', sans-serif)",
                      }}
                    >
                      {step}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <span
                      className="material-symbols-rounded text-xl shrink-0"
                      style={{ color: "var(--md-sys-color-primary)", fontVariationSettings: "'FILL' 0" }}
                    >
                      {icon}
                    </span>
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                        color: "var(--md-sys-color-on-surface-variant, #4a4520)",
                      }}
                    >
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-8 pb-10 pt-6 flex flex-wrap justify-center gap-3">
              <a
                href="https://eequeuestorage.blob.core.windows.net/staticfiles/jguni/ee-form-widget/form-1/widget.js"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-90 hover:scale-[1.02] active:scale-100"
                style={{
                  background: "var(--md-sys-color-primary)",
                  color: "#fff",
                  fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                  boxShadow: "0 4px 16px color-mix(in srgb, var(--md-sys-color-primary) 40%, transparent)",
                }}
              >
                <span className="material-symbols-rounded text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                  how_to_reg
                </span>
                Apply Now
              </a>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all hover:scale-[1.02] active:scale-100"
                style={{
                  border: "2px solid var(--md-sys-color-primary)",
                  color: "var(--md-sys-color-primary)",
                  fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                  background: "transparent",
                }}
              >
                <span className="material-symbols-rounded text-base" style={{ fontVariationSettings: "'FILL' 0" }}>
                  menu_book
                </span>
                View Programmes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-16"
        style={{ background: "var(--md-sys-color-surface-container-low, #f5f1e0)" }}
      >
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="text-center mb-8">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: "var(--font-heading, 'Unbounded', sans-serif)", color: "var(--md-sys-color-primary)" }}
            >
              Need Assistance?
            </h2>
            <p
              className="text-sm"
              style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "var(--md-sys-color-on-surface-variant, #6b6340)" }}
            >
              Our admissions team is here to help
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="rounded-2xl p-6 flex flex-col items-center text-center gap-3 transition-shadow hover:shadow-lg"
              style={{
                background: "var(--md-sys-color-surface, #fffff8)",
                border: "1px solid var(--md-sys-color-outline-variant, #e0dcc8)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent)" }}
              >
                <span
                  className="material-symbols-rounded text-2xl"
                  style={{ color: "var(--md-sys-color-primary)", fontVariationSettings: "'FILL' 1" }}
                >
                  call
                </span>
              </div>
              <div>
                <h3
                  className="font-semibold mb-1"
                  style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "var(--md-sys-color-on-surface, #1c1a06)" }}
                >
                  Call Us
                </h3>
                <p
                  className="text-sm"
                  style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "var(--md-sys-color-on-surface-variant, #6b6340)" }}
                >
                  +91 7567 7567 58
                </p>
              </div>
            </div>
            <div
              className="rounded-2xl p-6 flex flex-col items-center text-center gap-3 transition-shadow hover:shadow-lg"
              style={{
                background: "var(--md-sys-color-surface, #fffff8)",
                border: "1px solid var(--md-sys-color-outline-variant, #e0dcc8)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent)" }}
              >
                <span
                  className="material-symbols-rounded text-2xl"
                  style={{ color: "var(--md-sys-color-primary)", fontVariationSettings: "'FILL' 1" }}
                >
                  mail
                </span>
              </div>
              <div>
                <h3
                  className="font-semibold mb-1"
                  style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "var(--md-sys-color-on-surface, #1c1a06)" }}
                >
                  Email Us
                </h3>
                <p
                  className="text-sm"
                  style={{ fontFamily: "var(--font-body, 'Albert Sans', sans-serif)", color: "var(--md-sys-color-on-surface-variant, #6b6340)" }}
                >
                  admissions@jguni.in
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}