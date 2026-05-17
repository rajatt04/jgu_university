import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--md-sys-color-background)", color: "var(--md-sys-color-on-background)" }}
    >
      <section
        className="w-full animate-[fadeInUp_0.6s_ease-out_0.1s_both]"
        style={{ backgroundColor: "var(--md-sys-color-surface)" }}
      >
        <Hero />
      </section>

      <div
        className="relative h-px w-full overflow-visible"
        style={{ backgroundColor: "var(--md-sys-color-outline-variant)" }}
      >
        <div
          className="absolute inset-x-0 -top-4 h-8 opacity-20 blur-sm"
          style={{ background: "linear-gradient(to bottom, transparent, var(--md-sys-color-primary), transparent)" }}
        />
      </div>

      <section
        className="w-full animate-[fadeInUp_0.6s_ease-out_0.25s_both]"
        style={{ backgroundColor: "var(--md-sys-color-surface-container-low)" }}
      >
        <About />
      </section>

      <div className="relative flex items-center justify-center py-2">
        <div
          className="h-px flex-1"
          style={{ background: "linear-gradient(to right, transparent, var(--md-sys-color-outline-variant))" }}
        />
        <div
          className="mx-4 h-2 w-2 rotate-45 rounded-sm"
          style={{ backgroundColor: "var(--md-sys-color-tertiary)" }}
        />
        <div
          className="h-px flex-1"
          style={{ background: "linear-gradient(to left, transparent, var(--md-sys-color-outline-variant))" }}
        />
      </div>

      <section
        className="w-full animate-[fadeInUp_0.6s_ease-out_0.4s_both]"
        style={{ backgroundColor: "var(--md-sys-color-surface)" }}
      >
        <Programs />
      </section>

      <div
        className="relative h-px w-full overflow-visible"
        style={{ backgroundColor: "var(--md-sys-color-outline-variant)" }}
      >
        <div
          className="absolute inset-x-0 -top-4 h-8 opacity-10 blur-sm"
          style={{ background: "linear-gradient(to bottom, transparent, var(--md-sys-color-secondary), transparent)" }}
        />
      </div>

      <section
        className="w-full animate-[fadeInUp_0.6s_ease-out_0.55s_both]"
        style={{ backgroundColor: "var(--md-sys-color-surface-container)" }}
      >
        <Testimonials />
      </section>

      <div className="relative flex items-center justify-center py-2">
        <div
          className="h-px flex-1"
          style={{ background: "linear-gradient(to right, transparent, var(--md-sys-color-primary-container))" }}
        />
        <div
          className="mx-3 flex gap-1"
        >
          <span
            className="block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--md-sys-color-primary)" }}
          />
          <span
            className="block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--md-sys-color-secondary)" }}
          />
          <span
            className="block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--md-sys-color-tertiary)" }}
          />
        </div>
        <div
          className="h-px flex-1"
          style={{ background: "linear-gradient(to left, transparent, var(--md-sys-color-primary-container))" }}
        />
      </div>

      <section
        className="w-full animate-[fadeInUp_0.6s_ease-out_0.7s_both]"
        style={{
          background: "linear-gradient(135deg, var(--md-sys-color-primary-container), var(--md-sys-color-tertiary-container))",
        }}
      >
        <CTA />
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
