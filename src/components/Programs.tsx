"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { id: "ug", label: "Undergraduate" },
  { id: "pg", label: "Postgraduate" },
  { id: "doctoral", label: "Doctoral" },
  { id: "certificate", label: "Certificate" },
];

const programSlugs: Record<string, string> = {
  "BBA | BBA (Hons)": "/courses/bba",
  "B.Com | B.Com (Hons)": "/courses/bcom",
  "BCA | BCA (Hons)": "/courses/bca",
  "B.Tech - Computer Science": "/courses/b-tech",
  "B.Tech - Information Technology": "/courses/b-tech-it",
  "B.Tech - AI & Machine Learning": "/courses/b-tech-cse-ai-ml",
  "LL.B.": "/courses/llb",
  "MBA": "/courses/mba",
  "M.Com (Hons)": "/courses/mcom",
  "MCA": "/courses/mca",
  "M.Sc. Cyber Security": "/courses/msc-cyber",
  "M.Sc. Forensic Science": "/courses/msc-forensic",
  "M.Sc. Clinical Embryology": "/courses/msc-clinic",
  "Masters in Aviation & Hospitality": "/courses/mahtm-aviation-hospitality-travel-management",
  "LL.M.": "/courses",
  "Ph.D in Management": "/courses/doctoral-programmes",
  "Ph.D in Commerce": "/courses/doctoral-programmes",
  "Ph.D in Computing": "/courses/doctoral-programmes",
  "Ph.D in Law": "/courses/doctoral-programmes",
  "Ph.D in Forensic Science": "/courses/msc-forensic",
  "Metaverse": "/courses/metaverse",
  "Data Science & AI-ML": "/courses/data-science-ai-ml-deep-learning",
  "Blockchain": "/courses/blockchain",
  "Cyber Security": "/courses/cyber-security",
  "Digital Marketing": "/courses/digital-marketing",
  "Full Stack Architect": "/courses/full-stack-architect",
  "Azure DevOps": "/courses/azure-devops",
  "Robotic Process Automation": "/courses/robotic-process-automation",
};

const programs = {
  ug: [
    { title: "BBA | BBA (Hons)", duration: "3-4 years", icon: "business" },
    { title: "B.Com | B.Com (Hons)", duration: "3-4 years", icon: "account_balance" },
    { title: "BCA | BCA (Hons)", duration: "3-4 years", icon: "computer" },
    { title: "B.Tech - Computer Science", duration: "4 years", icon: "code" },
    { title: "B.Tech - Information Technology", duration: "4 years", icon: "terminal" },
    { title: "B.Tech - AI & Machine Learning", duration: "4 years", icon: "smart_toy" },
    { title: "LL.B.", duration: "3 years", icon: "gavel" },
  ],
  pg: [
    { title: "MBA", duration: "2 years", icon: "business_center" },
    { title: "M.Com (Hons)", duration: "2 years", icon: "account_balance" },
    { title: "MCA", duration: "2 years", icon: "laptop" },
    { title: "M.Sc. Cyber Security", duration: "2 years", icon: "security" },
    { title: "M.Sc. Forensic Science", duration: "2 years", icon: "biotech" },
    { title: "M.Sc. Clinical Embryology", duration: "2 years", icon: "pregnancy" },
    { title: "Masters in Aviation & Hospitality", duration: "2 years", icon: "flight" },
    { title: "LL.M.", duration: "2 years", icon: "balance" },
  ],
  doctoral: [
    { title: "Ph.D in Management", duration: "Min. 3 years", icon: "emoji_objects" },
    { title: "Ph.D in Commerce", duration: "Min. 3 years", icon: "trending_up" },
    { title: "Ph.D in Computing", duration: "Min. 3 years", icon: "dataset" },
    { title: "Ph.D in Law", duration: "Min. 3 years", icon: "policy" },
    { title: "Ph.D in Forensic Science", duration: "Min. 3 years", icon: "fingerprint" },
  ],
  certificate: [
    { title: "Metaverse", duration: "6 months", icon: "view_in_ar" },
    { title: "Data Science & AI-ML", duration: "6 months", icon: "analytics" },
    { title: "Blockchain", duration: "6 months", icon: "link" },
    { title: "Cyber Security", duration: "6 months", icon: "shield" },
    { title: "Digital Marketing", duration: "6 months", icon: "campaign" },
    { title: "Full Stack Architect", duration: "6 months", icon: "dns" },
    { title: "Azure DevOps", duration: "6 months", icon: "cloud" },
    { title: "Robotic Process Automation", duration: "6 months", icon: "robot" },
  ],
};

const features = [
  {
    icon: "sports_esports",
    title: "NEP 2020 Compliant",
    desc: "National Education Policy aligned programmes for modern learning.",
  },
  {
    icon: "handshake",
    title: "Industry Collaboration",
    desc: "Partnerships with IBM, ISRO, SAC, Coding Pro and more.",
  },
  {
    icon: "public",
    title: "Global Exposure",
    desc: "Collaborations with foreign universities for curriculum & exchange.",
  },
  {
    icon: "work",
    title: "On-Job Training",
    desc: "Full pay on-the-job training opportunities with industry leaders.",
  },
];

export default function Programs() {
  const [activeTab, setActiveTab] = useState("ug");

  const currentPrograms = programs[activeTab as keyof typeof programs];

  return (
    <section
      id="programmes"
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: "var(--md-sys-color-surface)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-2xl mx-auto mb-20">
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: "color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent)",
              color: "var(--md-sys-color-primary)",
              border: "1px solid color-mix(in srgb, var(--md-sys-color-primary) 25%, transparent)",
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: "14px" }}>school</span>
            Our Offerings
          </span>

          <h2
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-5"
            style={{
              color: "var(--md-sys-color-on-surface)",
            }}
          >
            Programmes Built{" "}
            <span
              className="relative inline-block"
              style={{
                color: "var(--md-sys-color-primary)",
                textShadow: "0 0 60px color-mix(in srgb, var(--md-sys-color-primary) 30%, transparent)",
              }}
            >
              for Tomorrow
              <span
                className="absolute -bottom-2 left-0 w-full h-1 rounded-full opacity-50"
                style={{
                  background: "linear-gradient(90deg, var(--md-sys-color-primary), transparent)",
                }}
              />
            </span>
          </h2>

          <p
            className="text-lg leading-relaxed"
            style={{
              color: "var(--md-sys-color-on-surface-variant)",
            }}
          >
            Choose from a wide range of UGC-approved programmes across 10+ schools.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className="px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer"
              style={{
                  ...(activeTab === cat.id
                  ? {
                      background: "var(--md-sys-color-primary)",
                      color: "var(--md-sys-color-on-primary)",
                      boxShadow: "0 4px 20px color-mix(in srgb, var(--md-sys-color-primary) 40%, transparent)",
                    }
                  : {
                      background: "color-mix(in srgb, var(--md-sys-color-on-surface) 6%, transparent)",
                      color: "var(--md-sys-color-on-surface-variant)",
                      border: "1px solid var(--md-sys-color-outline-variant)",
                    }),
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {currentPrograms.map((prog) => {
            const slug = programSlugs[prog.title] || "/courses";
            return (
              <Link
                key={prog.title}
                href={slug}
                className="group relative flex flex-col p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: "var(--md-sys-color-surface-container-low)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 12px 40px color-mix(in srgb, var(--md-sys-color-primary) 18%, transparent)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "color-mix(in srgb, var(--md-sys-color-primary) 40%, transparent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--md-sys-color-outline-variant)";
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: "color-mix(in srgb, var(--md-sys-color-primary) 14%, transparent)",
                  }}
                >
                  <span
                    className="material-symbols-rounded"
                    style={{
                      color: "var(--md-sys-color-primary)",
                      fontSize: "22px",
                    }}
                  >
                    {prog.icon}
                  </span>
                </div>

                <h3
                  className="text-sm font-semibold leading-snug mb-2 flex-1"
                  style={{
                    color: "var(--md-sys-color-on-surface)",
                    fontSize: "0.78rem",
                  }}
                >
                  {prog.title}
                </h3>

                <div className="flex items-center gap-1.5 mt-auto">
                  <span
                    className="material-symbols-rounded"
                    style={{
                      color: "var(--md-sys-color-on-surface-variant)",
                      fontSize: "13px",
                    }}
                  >
                    schedule
                  </span>
                  <p
                    className="text-xs"
                    style={{
                              color: "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {prog.duration}
                  </p>
                </div>

                <span
                  className="absolute bottom-0 left-0 w-0 h-0.5 rounded-b-2xl transition-all duration-300 group-hover:w-full"
                  style={{ background: "var(--md-sys-color-primary)" }}
                />
              </Link>
            );
          })}
        </div>

        <div
          className="rounded-3xl p-8 lg:p-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{
            background: "linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 6%, var(--md-sys-color-surface)), color-mix(in srgb, var(--md-sys-color-primary) 3%, var(--md-sys-color-surface-container)))",
            border: "1px solid color-mix(in srgb, var(--md-sys-color-primary) 15%, transparent)",
          }}
        >
          {features.map((f, i) => (
            <div key={f.title} className="flex flex-col gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "color-mix(in srgb, var(--md-sys-color-primary) 16%, transparent)",
                }}
              >
                <span
                  className="material-symbols-rounded"
                  style={{
                    color: "var(--md-sys-color-primary)",
                    fontSize: "20px",
                  }}
                >
                  {f.icon}
                </span>
              </div>
              <div>
                <h4
                  className="font-semibold mb-1"
                  style={{
                    color: "var(--md-sys-color-on-surface)",
                    fontSize: "0.78rem",
                  }}
                >
                  {f.title}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{
                          color: "var(--md-sys-color-on-surface-variant)",
                  }}
                >
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}