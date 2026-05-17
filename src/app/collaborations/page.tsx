import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Collaborations | JG University",
  description: "JG University partners with leading industry and academic institutions including IBM, ISRO, Coding Pro, and more.",
};

const partners = [
  { src: "/images/coding.png", alt: "Coding Pro", w: 200, h: 170 },
  { src: "/images/ibm.png", alt: "IBM", w: 200, h: 170 },
  { src: "/images/isro.png", alt: "ISRO", w: 200, h: 170 },
  { src: "/images/sac.png", alt: "SAC", w: 200, h: 170 },
  { src: "/images/yudiz.png", alt: "Yudiz", w: 200, h: 170 },
  { src: "/images/dev.png", alt: "Dev", w: 200, h: 170 },
  { src: "/images/aventure.png", alt: "Aventure", w: 200, h: 170 },
  { src: "/images/samy.png", alt: "Samy", w: 200, h: 170 },
  { src: "/images/asian-african.png", alt: "Asian African", w: 200, h: 170 },
  { src: "/images/virtual-height.png", alt: "Virtual Height", w: 200, h: 170 },
];

const highlights = [
  {
    icon: "school",
    title: "Foreign University Collaborations",
    description: "Partnerships with international universities for curriculum design, delivery, and student exchange programmes.",
  },
  {
    icon: "biotech",
    title: "Industry Research Partnerships",
    description: "Collaborative research initiatives with ISRO, SAC, and leading tech firms for cutting-edge innovation.",
  },
  {
    icon: "diversity_3",
    title: "Corporate Training & Placement",
    description: "Direct industry engagement through IBM, Coding Pro, and other partners for training and placement opportunities.",
  },
  {
    icon: "lightbulb",
    title: "Incubation & Startup Support",
    description: "R&D incubation centre supported by industry partners to nurture entrepreneurial talent.",
  },
  {
    icon: "public",
    title: "Global Exposure",
    description: "Cross-cultural exchange programmes and international internship opportunities for students.",
  },
  {
    icon: "handshake",
    title: "Industry-Aligned Curriculum",
    description: "Programmes co-created with industry experts to ensure relevance and employability.",
  },
];

export default function CollaborationsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-container/40" />
        <div aria-hidden className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-on-primary/5 blur-3xl" />
        <div aria-hidden className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-primary-container/30 blur-3xl" />
        <div className="relative container mx-auto px-4 text-center text-on-primary">
          <div className="inline-flex items-center gap-2 bg-on-primary/10 backdrop-blur-sm border border-on-primary/20 rounded-full px-4 py-1.5 text-sm font-body text-primary-container mb-6">
            <span className="material-symbols-rounded text-base leading-none">handshake</span>
            Our Partners &amp; Collaborations
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-4">
            Collaborations
          </h1>
          <p className="text-base md:text-lg font-body text-primary-container/80 max-w-xl mx-auto leading-relaxed">
            Strong industry and academic partnerships that empower our students with real-world expertise.
          </p>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-on-surface mb-3">Our Partners</h2>
            <p className="font-body text-on-surface-variant max-w-lg mx-auto">
              Trusted by leading organisations across industries and academia.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {partners.map((partner) => (
              <div
                key={partner.alt}
                className="flex items-center justify-center p-6 rounded-2xl bg-surface-variant/30 border border-outline-variant/50 hover:shadow-m3-3 hover:border-primary/30 hover:scale-105 transition-all duration-200 group"
              >
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={partner.w}
                  height={partner.h}
                  className="object-contain max-h-20 w-auto transition-transform duration-200 group-hover:scale-110"
                  style={{ maxWidth: "100%", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface-variant/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-on-surface mb-3">Collaboration Highlights</h2>
            <p className="font-body text-on-surface-variant max-w-lg mx-auto">
              How our partnerships create value for students and the academic community.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="bg-surface rounded-2xl p-6 shadow-m3-2 hover:shadow-m3-4 border border-outline-variant/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <span className="material-symbols-rounded text-2xl text-primary leading-none">{h.icon}</span>
                </div>
                <h3 className="font-bold font-heading text-base text-on-surface mb-2">{h.title}</h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
