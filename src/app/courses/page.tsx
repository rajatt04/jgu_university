import Link from "next/link";
import { courses, getAllCategories } from "@/data/courses";
import type { Metadata } from "next";

const courseBannerMap: Record<string, string> = {
  "b-tech": "/images/b-tech-banner.jpg",
  "b-tech-it": "/images/b-tech-it-banner.jpg",
  "bca": "/images/bca-banner.jpg",
  "bcom": "/images/bcom-banner.jpg",
  "mba": "/images/mba-banner.jpg",
  "mca": "/images/mca-banner.jpg",
  "imba": "/images/imba-banner.jpg",
  "imca": "/images/imca-banner.jpg",
  "blockchain": "/images/blockchain-banner.jpg",
  "cyber-security": "/images/cyber-security-banner.jpg",
  "digital-marketing": "/images/digital-marketing-banner.jpg",
  "full-stack-architect": "/images/full-stack-developer-banner.jpg",
  "azure-devops": "/images/devops-banner.jpg",
  "mobile-applications": "/images/mobile-applications-banner.jpg",
  "metaverse": "/images/metaverse-banner.jpg",
  "robotic-process-automation": "/images/robotic-banner.jpg",
  "doctoral-programmes": "/images/doctoral-banner.jpg",
  "mcom": "/images/m-com-banner.jpg",
};

export const metadata: Metadata = {
  title: "All Courses | JG University",
  description: "Explore all programmes offered at JG University",
};

export default function CoursesPage() {
  const categories = getAllCategories();

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: "var(--md-sys-color-primary)" }}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 60% 120%, rgb(255 220 100 / 0.4) 0%, transparent 70%), repeating-linear-gradient(45deg, transparent, transparent 40px, rgb(255 255 255 / 0.02) 40px, rgb(255 255 255 / 0.02) 41px)",
          }}
        />
        <div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgb(255 220 80 / 0.4), transparent)" }} />

        <div className="relative container mx-auto px-6 py-28 md:py-36 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-8"
            style={{
              background: "rgb(255 255 255 / 0.1)",
              border: "1px solid rgb(255 255 255 / 0.2)",
              color: "var(--md-sys-color-on-primary)",
            }}
          >
            <span className="material-symbols-rounded text-sm" style={{ fontSize: "14px" }}>auto_awesome</span>
            Academic Excellence
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight"
            style={{
              color: "var(--md-sys-color-on-primary)",
            }}
          >
            Our
            <br />
            <span style={{ color: "rgb(255 220 80)" }}>Programmes</span>
          </h1>

          <p
            className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{
              color: "rgb(255 255 255 / 0.72)",
            }}
          >
            Discover your path with our range of future-ready undergraduate, postgraduate, and certification programmes designed for tomorrow's leaders.
          </p>

          <div
            className="flex items-center justify-center gap-8 mt-12 pt-12"
            style={{ borderTop: "1px solid rgb(255 255 255 / 0.12)" }}
          >
            {[
              { icon: "school", label: "Programmes", value: `${courses.length}+` },
              { icon: "groups", label: "Students", value: "12,000+" },
              { icon: "workspace_premium", label: "Ranked", value: "#1 State" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-heading text-2xl md:text-3xl font-bold mb-1" style={{ color: "rgb(255 220 80)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="font-body text-xs uppercase tracking-widest" style={{ color: "rgb(255 255 255 / 0.55)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20 md:py-28"
        style={{ background: "var(--md-sys-color-surface)" }}
      >
        <div className="container mx-auto px-6">
          {categories.map((cat) => {
            const catCourses = courses.filter((c) => c.category === cat.key);
            if (catCourses.length === 0) return null;
            return (
              <div key={cat.key} className="mb-20 last:mb-0">
                <div className="flex items-center gap-4 mb-10">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
                    style={{ background: "var(--md-sys-color-primary-container)" }}
                  >
                    <span
                      className="material-symbols-rounded"
                      style={{ fontSize: "20px", color: "var(--md-sys-color-primary)" }}
                    >
                      collections_bookmark
                    </span>
                  </div>
                  <div>
                    <h2
                      className="text-xl md:text-2xl font-bold leading-tight"
                      style={{
                                  color: "var(--md-sys-color-on-surface)",
                      }}
                    >
                      {cat.label}
                    </h2>
                    <p
                      className="text-xs mt-0.5"
                      style={{
                                  color: "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {catCourses.length} programme{catCourses.length !== 1 ? "s" : ""} available
                    </p>
                  </div>
                  <div
                    className="flex-1 h-px ml-2"
                    style={{ background: "var(--md-sys-color-outline-variant)" }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {catCourses.map((course) => {
                    const bannerSrc = courseBannerMap[course.slug];
                    return (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300"
                      style={{
                        background: "var(--md-sys-color-surface-container-low)",
                        border: "1px solid var(--md-sys-color-outline-variant)",
                        boxShadow: "0 1px 3px rgb(0 0 0 / 0.06), 0 1px 2px rgb(0 0 0 / 0.04)",
                      }}
                    >
                      {bannerSrc ? (
                        <div className="relative h-28 overflow-hidden">
                          <img
                            src={bannerSrc}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div
                            className="absolute inset-0"
                            style={{
                              background: "linear-gradient(to top, var(--md-sys-color-surface-container-low), transparent 50%)",
                            }}
                          />
                          <div
                            className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          >
                            <span
                              className="material-symbols-rounded text-sm"
                              style={{ color: "var(--md-sys-color-on-surface)", opacity: 0.6 }}
                            >
                              arrow_forward
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="h-1.5 w-full"
                          style={{ background: "var(--md-sys-color-primary)" }}
                        />
                      )}

                      <div className="p-5 flex flex-col flex-1">
                        <h3
                          className="text-base font-bold leading-snug mb-2 transition-colors duration-200"
                          style={{
                                          color: "var(--md-sys-color-on-surface)",
                          }}
                        >
                          {course.title}
                        </h3>

                        <p
                          className="text-xs leading-relaxed mb-5 flex-1"
                          style={{
                                          color: "var(--md-sys-color-on-surface-variant)",
                          }}
                        >
                          {course.school}
                        </p>

                        <div
                          className="flex items-center justify-between pt-4"
                          style={{ borderTop: "1px solid var(--md-sys-color-outline-variant)" }}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className="material-symbols-rounded"
                              style={{ fontSize: "15px", color: "var(--md-sys-color-secondary)" }}
                            >
                              schedule
                            </span>
                            <span
                              className="text-xs font-semibold"
                              style={{
                                                  color: "var(--md-sys-color-secondary)",
                              }}
                            >
                              {course.duration}
                            </span>
                          </div>
                          <span
                            className="text-xs font-bold tracking-wide uppercase"
                            style={{
                                              color: "var(--md-sys-color-primary)",
                            }}
                          >
                            Explore
                          </span>
                        </div>
                      </div>
                     </Link>
                   );
                 })}
                 </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "var(--md-sys-color-primary)" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 80% at 50% 110%, rgb(255 220 80 / 0.18) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, transparent, transparent 30px, rgb(255 255 255 / 1) 30px, rgb(255 255 255 / 1) 31px)",
          }}
        />

        <div className="relative container mx-auto px-6 text-center">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8"
            style={{ background: "rgb(255 255 255 / 0.12)" }}
          >
            <span
              className="material-symbols-rounded"
              style={{ fontSize: "28px", color: "rgb(255 220 80)" }}
            >
              support_agent
            </span>
          </div>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
            style={{
              color: "var(--md-sys-color-on-primary)",
            }}
          >
            Still Have Questions?
          </h2>

          <p
            className="max-w-xl mx-auto mb-10 text-base leading-relaxed"
            style={{
              color: "rgb(255 255 255 / 0.72)",
            }}
          >
            Our admissions team is ready to guide you to the perfect programme. Reach out â we respond within 24 hours.
          </p>

          <Link
            href="/admission"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{
              background: "var(--md-sys-color-on-primary)",
              color: "var(--md-sys-color-primary)",
              boxShadow: "0 4px 24px rgb(0 0 0 / 0.18)",
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>mail</span>
            Contact Admissions
          </Link>
        </div>
      </section>
    </>
  );
}