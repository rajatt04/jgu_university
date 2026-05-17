import { Course } from "@/data/courses";
import Link from "next/link";

interface Props {
  course: Course;
}

const bannerMap: Record<string, string> = {
  "b-tech": "/images/b-tech-banner.jpg",
  "b-tech-it": "/images/b-tech-it-banner.jpg",
  "b-tech-cse-ai-ml": "/images/b-tech-banner.jpg",
  "b-tech-cse-ai": "/images/b-tech-banner.jpg",
  "b-tech-cse-big-data-analytics": "/images/b-tech-banner.jpg",
  "b-tech-computer-engineering": "/images/b-tech-banner.jpg",
  "btech-artificial-intelligence": "/images/b-tech-banner.jpg",
  "btech-data-science": "/images/b-tech-banner.jpg",
  "bca": "/images/bca-banner.jpg",
  "bcom": "/images/bcom-banner.jpg",
  "bcom-hons-acca": "/images/bcom-banner.jpg",
  "mcom": "/images/m-com-banner.jpg",
  "mba": "/images/mba-banner.jpg",
  "mba-international-trade-finance": "/images/mba-banner.jpg",
  "imba": "/images/imba-banner.jpg",
  "ibbamba": "/images/mba-banner.jpg",
  "ibbambaaht": "/images/mba-banner.jpg",
  "bba": "/images/mba-banner.jpg",
  "bba-hons-itrade-finance": "/images/mba-banner.jpg",
  "mca": "/images/mca-banner.jpg",
  "imca": "/images/imca-banner.jpg",
  "blockchain": "/images/blockchain-banner.jpg",
  "cyber-security": "/images/cyber-security-banner.jpg",
  "digital-marketing": "/images/digital-marketing-banner.jpg",
  "full-stack-architect": "/images/full-stack-developer-banner.jpg",
  "azure-devops": "/images/devops-banner.jpg",
  "industrial-internet-of-things": "/images/iiot-banner.jpg",
  "mobile-applications": "/images/mobile-applications-banner.jpg",
  "metaverse": "/images/metaverse-banner.jpg",
  "robotic-process-automation": "/images/robotic-banner.jpg",
  "doctoral-programmes": "/images/doctoral-banner.jpg",
  "bsc-hons-imsc-forensic-science": "/images/bmls-banner.jpg",
  "msc-forensic": "/images/bmls-banner.jpg",
};

export default function CourseTemplate({ course }: Props) {
  const bannerSrc = bannerMap[course.slug];
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--md-sys-color-primary)] min-h-[420px] flex items-end">
        {bannerSrc && (
          <img
            src={bannerSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 95%, black) 0%, var(--md-sys-color-primary) 50%, color-mix(in srgb, var(--md-sys-color-primary) 80%, var(--md-sys-color-tertiary)) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px), radial-gradient(circle at 50% 50%, white 0.5px, transparent 0.5px)",
            backgroundSize: "60px 60px, 40px 40px, 20px 20px",
          }}
        />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 translate-x-1/3"
          style={{ background: "var(--md-sys-color-on-primary)" }}
        />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 translate-y-1/2 -translate-x-1/4"
          style={{ background: "var(--md-sys-color-on-primary)" }}
        />
        <div className="relative container mx-auto px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="max-w-4xl">
            {course.school && (
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-[var(--md-sys-color-on-primary)]/20 bg-[var(--md-sys-color-on-primary)]/10 backdrop-blur-sm">
                <span className="material-symbols-rounded text-base" style={{ color: "var(--md-sys-color-primary-container)" }}>
                  account_balance
                </span>
                <span className="text-sm font-medium font-body" style={{ color: "var(--md-sys-color-primary-container)" }}>
                  {course.school}
                </span>
              </div>
            )}
            {course.subtitle && (
              <p
                className="text-base md:text-lg font-body mb-3 opacity-75"
                style={{ color: "var(--md-sys-color-primary-container)" }}
              >
                {course.subtitle}
              </p>
            )}
            <h1
              className="text-4xl md:text-6xl font-heading font-bold leading-tight tracking-tight"
              style={{ color: "var(--md-sys-color-on-primary)" }}
            >
              {course.title}
            </h1>
            <div
              className="mt-6 h-1 w-20 rounded-full"
              style={{ background: "var(--md-sys-color-primary-container)" }}
            />
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              {
                icon: "event",
                label: "Commencement",
                value: course.commencement,
              },
              { icon: "schedule", label: "Duration", value: course.duration },
              {
                icon: "school",
                label: "Eligibility",
                value: course.eligibility,
              },
            ].map(({ icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl p-5 shadow-lg flex items-center gap-4"
                style={{
                  background: "var(--md-sys-color-surface)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "var(--md-sys-color-primary-container)" }}
                >
                  <span
                    className="material-symbols-rounded text-xl"
                    style={{ color: "var(--md-sys-color-on-primary-container)" }}
                  >
                    {icon}
                  </span>
                </div>
                <div>
                  <p
                    className="text-xs font-body uppercase tracking-widest font-semibold mb-0.5"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {label}
                  </p>
                  <p
                    className="font-body font-semibold text-sm leading-snug"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start max-w-6xl mx-auto">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-1 h-8 rounded-full"
                  style={{ background: "var(--md-sys-color-primary)" }}
                />
                <h2
                  className="text-2xl md:text-3xl font-heading font-bold"
                  style={{ color: "var(--md-sys-color-on-surface)" }}
                >
                  Programme Overview
                </h2>
              </div>
              <p
                className="font-body text-base leading-relaxed"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {course.description}
              </p>
            </div>
            <div className="lg:col-span-2">
              <div
                className="rounded-3xl overflow-hidden"
                style={{
                  background: "var(--md-sys-color-surface-variant)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="px-6 py-4"
                  style={{ background: "var(--md-sys-color-primary)" }}
                >
                  <h3
                    className="font-heading font-bold text-lg"
                    style={{ color: "var(--md-sys-color-on-primary)" }}
                  >
                    At a Glance
                  </h3>
                </div>
                <div className="p-6 space-y-5">
                  {[
                    {
                      icon: "schedule",
                      label: "Duration",
                      value: course.duration,
                    },
                    {
                      icon: "person_check",
                      label: "Eligibility",
                      value: course.eligibility,
                    },
                    {
                      icon: "currency_rupee",
                      label: "Fee per Semester",
                      value: course.fee,
                    },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <span
                        className="material-symbols-rounded text-xl mt-0.5"
                        style={{ color: "var(--md-sys-color-primary)" }}
                      >
                        {icon}
                      </span>
                      <div>
                        <p
                          className="text-xs font-body"
                          style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        >
                          {label}
                        </p>
                        <p
                          className="font-body font-semibold text-sm"
                          style={{ color: "var(--md-sys-color-on-surface)" }}
                        >
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ background: "var(--md-sys-color-surface-variant)" }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2
                className="text-2xl md:text-3xl font-heading font-bold mb-3"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                Fee Structure
              </h2>
              <p
                className="font-body"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                Transparent and structured fee breakdown for this programme
              </p>
            </div>
            <div
              className="rounded-3xl overflow-hidden shadow-lg"
              style={{
                background: "var(--md-sys-color-surface)",
                border: "1px solid var(--md-sys-color-outline-variant)",
              }}
            >
              <div
                className="p-8 flex items-center justify-between"
                style={{
                  borderBottom: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div className="flex items-center gap-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: "var(--md-sys-color-primary-container)" }}
                  >
                    <span
                      className="material-symbols-rounded text-3xl"
                      style={{ color: "var(--md-sys-color-on-primary-container)" }}
                    >
                      currency_rupee
                    </span>
                  </div>
                  <div>
                    <p
                      className="text-xs font-body uppercase tracking-widest font-semibold mb-1"
                      style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                      Tuition Fee
                    </p>
                    <p
                      className="font-heading font-bold text-3xl"
                      style={{ color: "var(--md-sys-color-primary)" }}
                    >
                      {course.fee}
                    </p>
                  </div>
                </div>
                <div
                  className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: "var(--md-sys-color-primary-container)" }}
                >
                  <span
                    className="material-symbols-rounded text-base"
                    style={{ color: "var(--md-sys-color-on-primary-container)" }}
                  >
                    info
                  </span>
                  <span
                    className="text-sm font-body font-medium"
                    style={{ color: "var(--md-sys-color-on-primary-container)" }}
                  >
                    Per Semester
                  </span>
                </div>
              </div>
              <div
                className="px-8 py-4 flex items-center gap-2"
                style={{ background: "var(--md-sys-color-primary-container)" }}
              >
                <span
                  className="material-symbols-rounded text-base"
                  style={{ color: "var(--md-sys-color-on-primary-container)" }}
                >
                  verified
                </span>
                <p
                  className="text-sm font-body"
                  style={{ color: "var(--md-sys-color-on-primary-container)" }}
                >
                  Fee subject to revision as per university norms. Scholarships may be applicable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="text-2xl md:text-3xl font-heading font-bold mb-3"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                Eligibility Criteria
              </h2>
              <p
                className="font-body"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                Review the requirements before applying
              </p>
            </div>
            <div className="space-y-3 mb-8">
              {course.eligibilityDetails.map((detail, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-2xl"
                  style={{
                    background: "var(--md-sys-color-surface)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: "var(--md-sys-color-primary-container)" }}
                  >
                    <span
                      className="material-symbols-rounded text-sm"
                      style={{ color: "var(--md-sys-color-on-primary-container)" }}
                    >
                      check
                    </span>
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-2xl p-6 text-center"
                style={{
                  background: "var(--md-sys-color-primary)",
                }}
              >
                <span
                  className="material-symbols-rounded text-2xl mb-3 block"
                  style={{ color: "var(--md-sys-color-primary-container)" }}
                >
                  groups
                </span>
                <p
                  className="text-xs font-body uppercase tracking-widest font-semibold mb-2"
                  style={{ color: "var(--md-sys-color-primary-container)", opacity: 0.8 }}
                >
                  Open Category
                </p>
                <p
                  className="font-heading font-bold text-3xl"
                  style={{ color: "var(--md-sys-color-on-primary)" }}
                >
                  {course.openCategory}
                </p>
              </div>
              <div
                className="rounded-2xl p-6 text-center"
                style={{
                  background: "var(--md-sys-color-secondary-container)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <span
                  className="material-symbols-rounded text-2xl mb-3 block"
                  style={{ color: "var(--md-sys-color-on-secondary-container)" }}
                >
                  diversity_3
                </span>
                <p
                  className="text-xs font-body uppercase tracking-widest font-semibold mb-2"
                  style={{ color: "var(--md-sys-color-on-secondary-container)", opacity: 0.7 }}
                >
                  Reserved Category
                </p>
                <p
                  className="font-heading font-bold text-3xl"
                  style={{ color: "var(--md-sys-color-on-secondary-container)" }}
                >
                  {course.reservedCategory}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ background: "var(--md-sys-color-surface-variant)" }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-3xl font-heading font-bold mb-3"
              style={{ color: "var(--md-sys-color-on-surface)" }}
            >
              Programme Highlights
            </h2>
            <p
              className="font-body"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              What makes this programme stand out
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {course.highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-2xl group transition-all"
                style={{
                  background: "var(--md-sys-color-surface)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "var(--md-sys-color-primary-container)" }}
                >
                  <span
                    className="material-symbols-rounded text-base"
                    style={{ color: "var(--md-sys-color-on-primary-container)" }}
                  >
                    star
                  </span>
                </div>
                <p
                  className="font-body text-sm leading-relaxed pt-2"
                  style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                  {h}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="text-2xl md:text-3xl font-heading font-bold mb-3"
                style={{ color: "var(--md-sys-color-on-surface)" }}
              >
                Programme Objectives
              </h2>
              <p
                className="font-body"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                The core goals this programme aims to achieve
              </p>
            </div>
            <div className="space-y-4">
              {course.objectives.map((obj, i) => (
                <div
                  key={i}
                  className="flex items-start gap-5 p-5 rounded-2xl"
                  style={{
                    background: "var(--md-sys-color-surface)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-heading font-bold text-sm"
                    style={{
                      background: "var(--md-sys-color-primary)",
                      color: "var(--md-sys-color-on-primary)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed pt-1.5"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {obj}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ background: "var(--md-sys-color-surface-variant)" }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-3xl font-heading font-bold mb-3"
              style={{ color: "var(--md-sys-color-on-surface)" }}
            >
              Learning Outcomes
            </h2>
            <p
              className="font-body"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              What you will achieve upon completion
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {course.outcomes.map((outcome, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "var(--md-sys-color-surface)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <div
                  className="h-1"
                  style={{ background: "var(--md-sys-color-primary)" }}
                />
                <div className="p-5 flex items-start gap-3">
                  <span
                    className="material-symbols-rounded text-xl mt-0.5 shrink-0"
                    style={{ color: "var(--md-sys-color-primary)" }}
                  >
                    emoji_events
                  </span>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-2xl md:text-3xl font-heading font-bold mb-3"
              style={{ color: "var(--md-sys-color-on-surface)" }}
            >
              Why Choose This Programme
            </h2>
            <p
              className="font-body"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              Distinct advantages that set this programme apart
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {course.advantages.map((adv, i) => (
              <div
                key={i}
                className="rounded-3xl p-7 transition-all hover:-translate-y-1"
                style={{
                  background: "var(--md-sys-color-surface)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                  boxShadow: "0 1px 3px color-mix(in srgb, var(--md-sys-color-shadow) 8%, transparent)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "var(--md-sys-color-primary-container)" }}
                >
                  <span
                    className="material-symbols-rounded text-2xl"
                    style={{ color: "var(--md-sys-color-on-primary-container)" }}
                  >
                    workspace_premium
                  </span>
                </div>
                <h3
                  className="font-heading font-bold text-base mb-3"
                  style={{ color: "var(--md-sys-color-on-surface)" }}
                >
                  {adv.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "var(--md-sys-color-primary)" }}
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, var(--md-sys-color-on-primary) 0, var(--md-sys-color-on-primary) 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10 -translate-y-1/2 translate-x-1/4"
          style={{ background: "var(--md-sys-color-on-primary)" }}
        />
        <div className="relative container mx-auto px-6 text-center">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 mx-auto"
            style={{ background: "var(--md-sys-color-primary-container)" }}
          >
            <span
              className="material-symbols-rounded text-3xl"
              style={{ color: "var(--md-sys-color-on-primary-container)" }}
            >
              rocket_launch
            </span>
          </div>
          <h2
            className="text-2xl md:text-4xl font-heading font-bold mb-4"
            style={{ color: "var(--md-sys-color-on-primary)" }}
          >
            Ready to Begin Your Journey?
          </h2>
          <p
            className="font-body text-base mb-10 max-w-xl mx-auto opacity-80"
            style={{ color: "var(--md-sys-color-primary-container)" }}
          >
            Take the first step towards a rewarding career. Apply now for admissions at JG University.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/admission"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{
                background: "var(--md-sys-color-on-primary)",
                color: "var(--md-sys-color-primary)",
              }}
            >
              <span className="material-symbols-rounded text-base">edit_document</span>
              Apply Now
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-sm transition-all hover:scale-105"
              style={{
                background: "transparent",
                color: "var(--md-sys-color-on-primary)",
                border: "2px solid color-mix(in srgb, var(--md-sys-color-on-primary) 40%, transparent)",
              }}
            >
              <span className="material-symbols-rounded text-base">library_books</span>
              View All Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
