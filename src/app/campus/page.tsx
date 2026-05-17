import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Campus | JG University",
  description: "Explore JG University's state-of-the-art campus with modern labs, library, and world-class facilities in Ahmedabad.",
};

const campusPhotos = [
  { src: "/images/campus/3.jpg", alt: "Campus Building" },
  { src: "/images/campus/4.jpg", alt: "Campus View" },
  { src: "/images/campus/5.jpg", alt: "Campus Grounds" },
  { src: "/images/campus/6.jpg", alt: "Campus Corridor" },
  { src: "/images/campus/7.jpg", alt: "Campus Entrance" },
  { src: "/images/campus/8.jpg", alt: "Campus Auditorium" },
  { src: "/images/campus/9.jpg", alt: "Campus Classroom" },
  { src: "/images/campus/10.jpg", alt: "Campus Event" },
  { src: "/images/campus/11.jpg", alt: "Campus Library" },
  { src: "/images/campus/12.jpg", alt: "Campus Lab" },
  { src: "/images/campus/13.jpg", alt: "Campus Outdoors" },
];

const upcomingPhotos = [
  { src: "/images/CRM08261-fin.webp", alt: "Upcoming Campus Design" },
  { src: "/images/CRM0SCENE.webp", alt: "Upcoming Campus Scene" },
  { src: "/images/CRM08304-fin.webp", alt: "Upcoming Campus Building" },
  { src: "/images/CRM08212-fin.webp", alt: "Upcoming Campus Interior" },
  { src: "/images/CRM08255-fin.webp", alt: "Upcoming Campus View" },
];

const amenities = [
  { src: "/images/lab.png", label: "IIoT Lab" },
  { src: "/images/r&d.png", label: "R&D + Incubation" },
  { src: "/images/library.png", label: "Tech-enabled Library" },
  { src: "/images/wi-fi-campus.png", label: "Wi-Fi Enabled Campus" },
];

const features = [
  "National Education Policy (NEP) 2020 & UGC Compliant Programmes",
  "Faculty Members with Industry Experience and Academic Expertise",
  "Collaboration with Foreign Universities for Curriculum, Delivery, and Student Exchange",
  "Hands-on Experience using Industry Use-Cases and Emerging Tech",
  "Full Pay On-The-Job Training Opportunities",
  "Cross-Cultural and Cross-Sectoral Internships",
  "Course-Embedded Capstone Projects",
  "24×7 Accessibility of Facilities to Students and Faculty Members",
];

export default function CampusPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-container/40" />
        <div aria-hidden className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-on-primary/5 blur-3xl" />
        <div aria-hidden className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-primary-container/30 blur-3xl" />
        <div className="relative container mx-auto px-4 text-center text-on-primary">
          <div className="inline-flex items-center gap-2 bg-on-primary/10 backdrop-blur-sm border border-on-primary/20 rounded-full px-4 py-1.5 text-sm font-body text-primary-container mb-6">
            <span className="material-symbols-rounded text-base leading-none">location_city</span>
            Explore Our Campus
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-4">
            Our Campus
          </h1>
          <p className="text-base md:text-lg font-body text-primary-container/80 max-w-xl mx-auto leading-relaxed">
            A modern, tech-driven campus designed to inspire learning, innovation, and growth.
          </p>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-on-surface mb-3">Campus Gallery</h2>
            <p className="font-body text-on-surface-variant max-w-lg mx-auto">
              Take a virtual tour of our sprawling campus with world-class infrastructure.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {campusPhotos.map((photo) => (
              <div key={photo.src} className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-m3-2 group cursor-pointer">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="font-body text-sm font-medium text-white">{photo.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface-variant/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-on-surface mb-3">Upcoming Campus</h2>
            <p className="font-body text-on-surface-variant max-w-lg mx-auto">
              Our vision for an expanded, future-ready campus with enhanced facilities.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div className="sm:col-span-2 lg:row-span-2 relative aspect-[2/1] sm:aspect-[2/1] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden shadow-m3-3">
              <Image
                src={upcomingPhotos[0].src}
                alt={upcomingPhotos[0].alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 66vw"
              />
            </div>
            {upcomingPhotos.slice(1).map((photo) => (
              <div key={photo.src} className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-m3-2">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-on-surface mb-3">Campus Amenities</h2>
            <p className="font-body text-on-surface-variant max-w-lg mx-auto">
              World-class facilities that empower students to excel.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto">
            {amenities.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-3 min-w-[120px]">
                <div className="w-20 h-20 rounded-2xl bg-primary-container/40 flex items-center justify-center shadow-m3-1 hover:shadow-m3-3 hover:scale-105 transition-all duration-200">
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
                <p className="font-body text-sm font-semibold text-on-surface text-center">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-container/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-surface rounded-3xl shadow-m3-3 border border-outline-variant/50 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-rounded text-xl text-primary leading-none">stars</span>
              </div>
              <h2 className="text-2xl font-bold font-heading text-on-surface">JG University Salient Features</h2>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 p-3 rounded-xl bg-surface-variant/30 hover:bg-primary-container/20 transition-colors">
                  <span className="material-symbols-rounded text-primary text-lg leading-none mt-0.5 shrink-0">check_circle</span>
                  <span className="font-body text-sm text-on-surface-variant leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
