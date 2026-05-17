import { notFound } from "next/navigation";
import { getCourseBySlug, courses } from "@/data/courses";
import CourseTemplate from "@/components/CourseTemplate";
import type { Metadata } from "next";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} | JG University`,
    description: course.description.slice(0, 160),
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--md-sys-color-background)", color: "var(--md-sys-color-on-background)" }}
    >
      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "var(--md-sys-color-surface-container-lowest)" }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 60% 40%, rgb(104 95 18 / 0.45) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgb(104 95 18 / 0.2) 0%, transparent 60%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 79px, var(--md-sys-color-outline) 80px), repeating-linear-gradient(90deg, transparent, transparent 79px, var(--md-sys-color-outline) 80px)",
          }}
        />

        <header
          className="relative border-b"
          style={{ borderColor: "var(--md-sys-color-outline-variant)" }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
                style={{ backgroundColor: "var(--md-sys-color-primary)" }}
              >
                <span
                  className="material-symbols-rounded text-lg"
                  style={{ color: "var(--md-sys-color-on-primary)", fontSize: "20px" }}
                >
                  school
                </span>
              </div>
              <span
                className="text-sm font-semibold tracking-widest uppercase"
                style={{
                  fontFamily: "var(--font-heading, 'Unbounded', sans-serif)",
                  color: "var(--md-sys-color-on-surface)",
                  letterSpacing: "0.12em",
                }}
              >
                JG University
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: "Programmes", href: "/courses", icon: "menu_book" },
                { label: "Research", href: "/research", icon: "biotech" },
                { label: "Campus", href: "/campus", icon: "location_city" },
              ].map(({ label, href, icon }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                    color: "var(--md-sys-color-on-surface-variant)",
                  }}
                >
                  <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>
                    {icon}
                  </span>
                  {label}
                </Link>
              ))}
            </nav>

            <Link
              href="/apply"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium shadow-sm transition-all duration-200 hover:shadow-md"
              style={{
                fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                backgroundColor: "var(--md-sys-color-primary)",
                color: "var(--md-sys-color-on-primary)",
              }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>
                edit_square
              </span>
              Apply Now
            </Link>
          </div>
        </header>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-20">
          <div className="mb-6">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm transition-colors duration-200 group"
              style={{
                fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                color: "var(--md-sys-color-primary)",
              }}
            >
              <span
                className="material-symbols-rounded transition-transform duration-200 group-hover:-translate-x-0.5"
                style={{ fontSize: "18px" }}
              >
                arrow_back
              </span>
              All Programmes
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="max-w-2xl">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6 border"
                style={{
                  fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                  backgroundColor: "var(--md-sys-color-primary-container)",
                  color: "var(--md-sys-color-on-primary-container)",
                  borderColor: "var(--md-sys-color-primary)",
                  borderWidth: "1px",
                  opacity: 0.9,
                }}
              >
                <span className="material-symbols-rounded" style={{ fontSize: "14px" }}>
                  verified
                </span>
                {course.school}
              </div>

              <h1
                className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight mb-6"
                style={{
                  fontFamily: "var(--font-heading, 'Unbounded', sans-serif)",
                  color: "var(--md-sys-color-on-surface)",
                  lineHeight: "1.1",
                }}
              >
                {course.title}
              </h1>

              <p
                className="text-lg leading-relaxed"
                style={{
                  fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                  color: "var(--md-sys-color-on-surface-variant)",
                  maxWidth: "56ch",
                }}
              >
                {course.description?.slice(0, 180)}
                {(course.description?.length ?? 0) > 180 ? "â¦" : ""}
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col gap-3 lg:items-end shrink-0">
              {[
                { icon: "schedule", label: "Duration", value: course.duration },
                { icon: "workspace_premium", label: "Fee (per semester)", value: course.fee },
                { icon: "fact_check", label: "Eligibility", value: course.eligibility },
              ].map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl"
                  style={{
                    backgroundColor: "var(--md-sys-color-surface-container)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                  }}
                >
                  <span
                    className="material-symbols-rounded"
                    style={{ fontSize: "20px", color: "var(--md-sys-color-primary)" }}
                  >
                    {icon}
                  </span>
                  <div>
                    <p
                      className="text-xs"
                      style={{
                        fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                        color: "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-sm font-semibold"
                      style={{
                        fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                        color: "var(--md-sys-color-on-surface)",
                      }}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-12 h-px w-full"
            style={{
              background:
                "linear-gradient(to right, var(--md-sys-color-primary), var(--md-sys-color-outline-variant), transparent)",
            }}
          />
        </div>
      </div>

      <div
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: "var(--md-sys-color-surface)",
          borderColor: "var(--md-sys-color-outline-variant)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
            {[
              { label: "Overview", icon: "info" },
              { label: "Curriculum", icon: "list_alt" },
              { label: "Entry Requirements", icon: "fact_check" },
              { label: "Fees & Funding", icon: "payments" },
              { label: "Careers", icon: "trending_up" },
            ].map(({ label, icon }) => (
              <button
                key={label}
                className="flex items-center gap-1.5 px-4 py-3 text-sm whitespace-nowrap transition-colors duration-150 border-b-2"
                style={{
                  fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                  color: "var(--md-sys-color-on-surface-variant)",
                  borderBottomColor: "transparent",
                }}
              >
                <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>
                  {icon}
                </span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-14">
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            backgroundColor: "var(--md-sys-color-surface)",
            border: "1px solid var(--md-sys-color-outline-variant)",
            boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)",
          }}
        >
          <div className="p-8 lg:p-12">
            <CourseTemplate course={course} />
          </div>
        </div>
      </main>

      <div
        className="mt-8 border-t"
        style={{
          backgroundColor: "var(--md-sys-color-surface-container-low)",
          borderColor: "var(--md-sys-color-outline-variant)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div
            className="rounded-3xl p-10 lg:p-14 relative overflow-hidden"
            style={{ backgroundColor: "var(--md-sys-color-primary-container)" }}
          >
            <div
              className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-20 pointer-events-none -translate-y-1/3 translate-x-1/4"
              style={{ backgroundColor: "var(--md-sys-color-primary)" }}
            />
            <div
              className="absolute left-1/2 bottom-0 w-40 h-40 rounded-full opacity-10 pointer-events-none translate-y-1/2"
              style={{ backgroundColor: "var(--md-sys-color-primary)" }}
            />

            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div>
                <p
                  className="text-sm font-semibold uppercase tracking-widest mb-3"
                  style={{
                    fontFamily: "var(--font-heading, 'Unbounded', sans-serif)",
                    color: "var(--md-sys-color-primary)",
                    letterSpacing: "0.14em",
                  }}
                >
                  Ready to Begin?
                </p>
                <h2
                  className="text-3xl lg:text-4xl font-bold mb-4"
                  style={{
                    fontFamily: "var(--font-heading, 'Unbounded', sans-serif)",
                    color: "var(--md-sys-color-on-primary-container)",
                    lineHeight: "1.2",
                  }}
                >
                  Apply for {course.title}
                </h2>
                <p
                  className="text-base max-w-lg"
                  style={{
                    fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                    color: "var(--md-sys-color-on-primary-container)",
                    opacity: 0.8,
                  }}
                >
                  Join a community of scholars and practitioners shaping the future. Applications are reviewed on a rolling basis.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-px"
                  style={{
                    fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                    backgroundColor: "var(--md-sys-color-primary)",
                    color: "var(--md-sys-color-on-primary)",
                  }}
                >
                  <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
                    edit_square
                  </span>
                  Start Application
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border transition-all duration-200 hover:-translate-y-px"
                  style={{
                    fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                    color: "var(--md-sys-color-on-primary-container)",
                    borderColor: "var(--md-sys-color-primary)",
                    backgroundColor: "transparent",
                  }}
                >
                  <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
                    chat_bubble
                  </span>
                  Speak to an Adviser
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer
        className="border-t"
        style={{
          backgroundColor: "var(--md-sys-color-surface-container-lowest)",
          borderColor: "var(--md-sys-color-outline-variant)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "var(--md-sys-color-primary)" }}
            >
              <span
                className="material-symbols-rounded"
                style={{ fontSize: "16px", color: "var(--md-sys-color-on-primary)" }}
              >
                school
              </span>
            </div>
            <span
              className="text-sm font-semibold tracking-widest uppercase"
              style={{
                fontFamily: "var(--font-heading, 'Unbounded', sans-serif)",
                color: "var(--md-sys-color-on-surface)",
                letterSpacing: "0.1em",
              }}
            >
              JG University
            </span>
          </div>

          <p
            className="text-xs text-center"
            style={{
              fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
              color: "var(--md-sys-color-on-surface-variant)",
            }}
          >
            Â© {new Date().getFullYear()} JG University. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Accessibility"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-xs transition-colors duration-150"
                style={{
                  fontFamily: "var(--font-body, 'Albert Sans', sans-serif)",
                  color: "var(--md-sys-color-on-surface-variant)",
                }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}