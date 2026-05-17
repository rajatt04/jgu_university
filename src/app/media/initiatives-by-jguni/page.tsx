import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Initiatives by JG University | Social Impact',
  description: 'Discover the social initiatives and community outreach programmes by JG University. Making a difference beyond the campus.',
};

const initiatives = [
  { title: 'Village Adoption Programme', desc: 'JG University has adopted three villages in Gujarat for holistic development including education, healthcare, sanitation, and skill development initiatives.', icon: 'house', status: 'Ongoing' },
  { title: 'Free Legal Aid Clinic', desc: 'A student-run legal aid clinic providing free legal consultation to underprivileged communities, supervised by experienced faculty from the School of Law.', icon: 'gavel', status: 'Ongoing' },
  { title: 'Green Campus Initiative', desc: 'A comprehensive sustainability programme including solar power installation, rainwater harvesting, waste management, and campus tree plantation drives.', icon: 'eco', status: 'Ongoing' },
  { title: 'Women Empowerment Cell', desc: "Dedicated cell organizing workshops, seminars, and awareness campaigns on women's rights, safety, and professional development.", icon: 'female', status: 'Ongoing' },
  { title: 'Skill Development Centre', desc: 'Free vocational training programmes in computer skills, tailoring, handicrafts, and entrepreneurship for local community members.', icon: 'handyman', status: 'Active' },
  { title: 'Research Innovation Hub', desc: 'A centre promoting interdisciplinary research with focus on solving local and regional challenges through innovation and technology.', icon: 'science', status: 'Active' },
  { title: 'Health & Wellness Camps', desc: 'Regular health check-up camps, blood donation drives, and mental health awareness programmes for students and the local community.', icon: 'medical_services', status: 'Ongoing' },
  { title: 'Digital Literacy Mission', desc: 'Bridging the digital divide by providing basic computer and internet literacy training to rural communities and senior citizens.', icon: 'devices', status: 'Active' },
];

const stats = [
  { value: '5,000+', label: 'Beneficiaries' },
  { value: '8', label: 'Active Initiatives' },
  { value: '3', label: 'Adopted Villages' },
  { value: '500+', label: 'Volunteers' },
];

export default function InitiativesPage() {
  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: 'var(--md-sys-color-background)', color: 'var(--md-sys-color-on-background)' }}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--md-sys-color-primary) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 -right-60 w-[500px] h-[500px] rounded-full opacity-8 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--md-sys-color-primary) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-6 blur-3xl"
          style={{ background: 'radial-gradient(ellipse, var(--md-sys-color-primary) 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 79px, var(--md-sys-color-primary) 79px, var(--md-sys-color-primary) 80px), repeating-linear-gradient(90deg, transparent, transparent 79px, var(--md-sys-color-primary) 79px, var(--md-sys-color-primary) 80px)',
          }}
        />
      </div>

      <section className="relative z-10 px-6 pt-28 pb-20 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border" style={{ borderColor: 'color-mix(in srgb, var(--md-sys-color-primary) 35%, transparent)', backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent)' }}>
          <span
            className="material-symbols-rounded text-base leading-none"
            style={{ color: 'var(--md-sys-color-primary)' }}
          >
            volunteer_activism
          </span>
          <span className="font-body text-sm font-medium tracking-widest uppercase" style={{ color: 'var(--md-sys-color-primary)' }}>
            Social Impact
          </span>
        </div>

        <h1
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-3xl mx-auto"
          style={{ color: 'var(--md-sys-color-on-background)' }}
        >
          Making a{' '}
          <span
            className="relative inline-block"
            style={{ color: 'var(--md-sys-color-primary)' }}
          >
            Difference
            <span
              className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
              style={{ background: 'linear-gradient(90deg, transparent, var(--md-sys-color-primary), transparent)' }}
            />
          </span>{' '}
          Beyond Campus
        </h1>

        <p
          className="font-body text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
        >
          Discover the social initiatives and community outreach programmes by JG University &mdash; bridging the gap between academia and community.
        </p>
      </section>

      <section className="relative z-10 px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative rounded-2xl p-6 text-center overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{
                backgroundColor: 'var(--md-sys-color-surface)',
                border: '1px solid color-mix(in srgb, var(--md-sys-color-primary) 20%, transparent)',
                boxShadow: '0 2px 20px color-mix(in srgb, var(--md-sys-color-primary) 6%, transparent)',
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 6%, transparent) 0%, transparent 60%)' }}
              />
              <p
                className="font-heading text-3xl sm:text-4xl font-bold mb-1 relative z-10"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                {stat.value}
              </p>
              <p
                className="font-body text-sm font-medium tracking-wide uppercase relative z-10"
                style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 pb-32 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
          <div>
            <h2
              className="font-heading text-2xl sm:text-3xl font-bold mb-2"
              style={{ color: 'var(--md-sys-color-on-background)' }}
            >
              Our Initiatives
            </h2>
            <div
              className="w-16 h-1 rounded-full"
              style={{ background: 'linear-gradient(90deg, var(--md-sys-color-primary), color-mix(in srgb, var(--md-sys-color-primary) 30%, transparent))' }}
            />
          </div>
          <span
            className="font-body text-sm px-3 py-1 rounded-full"
            style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent)', color: 'var(--md-sys-color-primary)' }}
          >
            {initiatives.length} programmes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {initiatives.map((item, index) => (
            <div
              key={item.title}
              className="group relative rounded-2xl p-6 flex flex-col gap-4 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{
                backgroundColor: 'var(--md-sys-color-surface)',
                border: '1px solid color-mix(in srgb, var(--md-sys-color-primary) 15%, transparent)',
                boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                animationDelay: `${index * 60}ms`,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 7%, transparent) 0%, transparent 65%)' }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, transparent, var(--md-sys-color-primary), transparent)' }}
              />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 18%, transparent) 0%, color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent) 100%)',
                    border: '1px solid color-mix(in srgb, var(--md-sys-color-primary) 20%, transparent)',
                  }}
                >
                  <span
                    className="material-symbols-rounded text-xl leading-none"
                    style={{ color: 'var(--md-sys-color-primary)' }}
                  >
                    {item.icon}
                  </span>
                </div>
                <span
                  className="font-body text-xs font-semibold px-2.5 py-1 rounded-full tracking-wide"
                  style={{
                    backgroundColor: item.status === 'Ongoing' ? 'color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent)' : 'color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent)',
                    color: 'var(--md-sys-color-primary)',
                    border: '1px solid color-mix(in srgb, var(--md-sys-color-primary) 20%, transparent)',
                  }}
                >
                  {item.status}
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-2 flex-1">
                <h3
                  className="font-heading text-sm font-bold leading-snug"
                  style={{ color: 'var(--md-sys-color-on-surface)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed flex-1"
                  style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                >
                  {item.desc}
                </p>
              </div>

              <div
                className="relative z-10 flex items-center gap-1.5 font-body text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                <span>Learn more</span>
                <span className="material-symbols-rounded text-sm leading-none">arrow_forward</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="relative z-10 mx-6 mb-20 max-w-7xl lg:mx-auto rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, color-mix(in srgb, var(--md-sys-color-primary) 15%, transparent) 0%, color-mix(in srgb, var(--md-sys-color-primary) 5%, transparent) 50%, color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent) 100%)',
          border: '1px solid color-mix(in srgb, var(--md-sys-color-primary) 25%, transparent)',
        }}
      >
        <div className="relative px-8 py-14 sm:py-16 text-center">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--md-sys-color-primary) 18%, transparent) 0%, transparent 60%)',
            }}
          />
          <span
            className="material-symbols-rounded text-5xl mb-5 block"
            style={{ color: 'var(--md-sys-color-primary)' }}
          >
            handshake
          </span>
          <h2
            className="font-heading text-2xl sm:text-3xl font-bold mb-4 relative z-10"
            style={{ color: 'var(--md-sys-color-on-background)' }}
          >
            Join Our Community Efforts
          </h2>
          <p
            className="font-body text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed relative z-10"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            Volunteer, contribute, or collaborate &mdash; every effort counts towards building a more equitable society.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            <button
              className="font-body font-semibold px-7 py-3 rounded-xl text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
              style={{
                backgroundColor: 'var(--md-sys-color-primary)',
                color: '#fff',
                boxShadow: '0 4px 20px color-mix(in srgb, var(--md-sys-color-primary) 35%, transparent)',
              }}
            >
              Volunteer Now
            </button>
            <button
              className="font-body font-semibold px-7 py-3 rounded-xl text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--md-sys-color-primary)',
                border: '1.5px solid color-mix(in srgb, var(--md-sys-color-primary) 50%, transparent)',
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}