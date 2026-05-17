import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Careers at JG University | Join Our Team',
  description: 'Explore career opportunities at JG University. Join a team of dedicated educators, researchers, and professionals shaping the future of education.',
};

const openings = [
  { title: 'Professor - Computer Science', department: 'School of Computing', location: 'Ahmedabad', type: 'Full-time', posted: '2 weeks ago' },
  { title: 'Associate Professor - Management', department: 'School of Management', location: 'Ahmedabad', type: 'Full-time', posted: '1 week ago' },
  { title: 'Assistant Professor - Commerce', department: 'School of Commerce', location: 'Ahmedabad', type: 'Full-time', posted: '3 days ago' },
  { title: 'Research Associate - AI & ML', department: 'School of Computing', location: 'Ahmedabad', type: 'Contract', posted: '1 week ago' },
  { title: 'Lab Technician - Forensic Science', department: 'School of Science', location: 'Ahmedabad', type: 'Full-time', posted: '5 days ago' },
  { title: 'Administrative Officer', department: 'Administration', location: 'Ahmedabad', type: 'Full-time', posted: '2 weeks ago' },
];

const perks = [
  { icon: 'trending_up', title: 'Professional Growth', desc: 'Continuous learning opportunities, workshops, and conference sponsorships.' },
  { icon: 'account_balance', title: 'Research Support', desc: 'Funded research projects, lab resources, and publication assistance.' },
  { icon: 'favorite', title: 'Health & Wellness', desc: 'Comprehensive health insurance, gym membership, and wellness programs.' },
  { icon: 'school', title: 'Education Benefits', desc: 'Tuition waivers for dependents and subsidized professional courses.' },
  { icon: 'schedule', title: 'Flexible Work', desc: 'Flexible schedules and hybrid work options for eligible positions.' },
  { icon: 'groups', title: 'Collaborative Culture', desc: 'Work with leading academics and industry experts in a vibrant environment.' },
];

export default function CareerPage() {
  return (
    <main
      className="min-h-screen font-body"
      style={{ backgroundColor: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }}
    >
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--md-sys-color-primary) 0%, var(--md-sys-color-secondary) 60%, var(--md-sys-color-tertiary) 100%)' }}
      >
        <img
          src="/images/campus/12.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-36">
          <div className="flex items-center gap-2 mb-6">
            <span
              className="text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.18)', color: 'var(--md-sys-color-on-primary)' }}
            >
              We&apos;re Hiring
            </span>
          </div>
          <h1
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl"
            style={{ color: 'var(--md-sys-color-on-primary)' }}
          >
            Shape the Future of Education
          </h1>
          <p
            className="text-lg md:text-xl max-w-2xl leading-relaxed mb-10 opacity-90"
            style={{ color: 'var(--md-sys-color-on-primary)' }}
          >
            Join a community of visionary educators, pioneering researchers, and passionate professionals at JG University — where every role drives meaningful impact.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#openings"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: 'var(--md-sys-color-on-primary)', color: 'var(--md-sys-color-primary)' }}
            >
              <span className="material-symbols-rounded text-base">work</span>
              View Openings
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border-2 transition-all duration-200 hover:scale-105"
              style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'var(--md-sys-color-on-primary)', backgroundColor: 'transparent' }}
            >
              <span className="material-symbols-rounded text-base">info</span>
              Our Process
            </a>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16"
          style={{
            background: 'linear-gradient(to bottom, transparent, var(--md-sys-color-surface))',
          }}
        />
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '200+', label: 'Faculty Members', icon: 'person' },
            { value: '50+', label: 'Research Projects', icon: 'science' },
            { value: '15+', label: 'Academic Schools', icon: 'domain' },
            { value: '10k+', label: 'Students Enrolled', icon: 'school' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl p-6 text-center transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: 'var(--md-sys-color-surface-container)', border: '1px solid var(--md-sys-color-outline-variant)' }}
            >
              <span
                className="material-symbols-rounded text-3xl mb-3 block"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                {stat.icon}
              </span>
              <div
                className="font-heading text-3xl font-bold mb-1"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                {stat.value}
              </div>
              <div className="text-sm opacity-70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="openings" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-2"
              style={{ color: 'var(--md-sys-color-primary)' }}
            >
              Opportunities
            </p>
            <h2
              className="font-heading text-3xl md:text-4xl font-bold"
              style={{ color: 'var(--md-sys-color-on-surface)' }}
            >
              Current Openings
            </h2>
          </div>
          <span
            className="text-sm px-4 py-2 rounded-full self-start md:self-auto"
            style={{ backgroundColor: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)' }}
          >
            {openings.length} positions available
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {openings.map((job, i) => (
            <div
              key={i}
              className="group rounded-3xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--md-sys-color-surface-container)',
                border: '1px solid var(--md-sys-color-outline-variant)',
              }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--md-sys-color-primary-container)' }}
                  >
                    <span
                      className="material-symbols-rounded text-xl"
                      style={{ color: 'var(--md-sys-color-on-primary-container)' }}
                    >
                      {job.department.includes('Computing') ? 'computer' : job.department.includes('Management') ? 'business_center' : job.department.includes('Commerce') ? 'bar_chart' : job.department.includes('Science') ? 'science' : job.department.includes('Admin') ? 'admin_panel_settings' : 'menu_book'}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-heading text-lg font-bold mb-1 group-hover:underline decoration-2 underline-offset-2"
                      style={{ color: 'var(--md-sys-color-on-surface)' }}
                    >
                      {job.title}
                    </h3>
                    <p
                      className="text-sm mb-3"
                      style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                    >
                      {job.department}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
                        style={{ backgroundColor: 'var(--md-sys-color-surface-container-high)', color: 'var(--md-sys-color-on-surface-variant)' }}
                      >
                        <span className="material-symbols-rounded text-xs">location_on</span>
                        {job.location}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: job.type === 'Contract' ? 'var(--md-sys-color-tertiary-container)' : 'var(--md-sys-color-secondary-container)',
                          color: job.type === 'Contract' ? 'var(--md-sys-color-on-tertiary-container)' : 'var(--md-sys-color-on-secondary-container)',
                        }}
                      >
                        <span className="material-symbols-rounded text-xs">
                          {job.type === 'Contract' ? 'timer' : 'verified'}
                        </span>
                        {job.type}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
                        style={{ backgroundColor: 'var(--md-sys-color-surface-container-high)', color: 'var(--md-sys-color-on-surface-variant)' }}
                      >
                        <span className="material-symbols-rounded text-xs">schedule</span>
                        Posted {job.posted}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href={`/careers/${job.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 hover:scale-105 shrink-0 self-start md:self-center"
                  style={{ backgroundColor: 'var(--md-sys-color-primary)', color: 'var(--md-sys-color-on-primary)' }}
                >
                  Apply Now
                  <span className="material-symbols-rounded text-base">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="py-24"
        style={{ backgroundColor: 'var(--md-sys-color-surface-container-low)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: 'var(--md-sys-color-primary)' }}
            >
              Why Join Us
            </p>
            <h2
              className="font-heading text-3xl md:text-4xl font-bold"
              style={{ color: 'var(--md-sys-color-on-surface)' }}
            >
              Life at JG University
            </h2>
            <p
              className="mt-4 max-w-xl mx-auto text-base leading-relaxed"
              style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
            >
              We invest in the people who invest in our students. Here&apos;s what comes with being part of our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--md-sys-color-surface)',
                  border: '1px solid var(--md-sys-color-outline-variant)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: 'var(--md-sys-color-primary-container)' }}
                >
                  <span
                    className="material-symbols-rounded text-2xl"
                    style={{ color: 'var(--md-sys-color-primary)' }}
                  >
                    {perk.icon}
                  </span>
                </div>
                <h3
                  className="font-heading text-lg font-bold mb-2"
                  style={{ color: 'var(--md-sys-color-on-surface)' }}
                >
                  {perk.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                >
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'var(--md-sys-color-primary)' }}
          >
            How It Works
          </p>
          <h2
            className="font-heading text-3xl md:text-4xl font-bold"
            style={{ color: 'var(--md-sys-color-on-surface)' }}
          >
            Our Hiring Process
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            A straightforward three-step journey from application to offer.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden md:block absolute top-14 left-1/6 right-1/6 h-0.5"
            style={{ backgroundColor: 'var(--md-sys-color-outline-variant)' }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              { step: '01', icon: 'send', title: 'Submit Application', desc: 'Browse our openings and submit your CV, cover letter, and any relevant portfolio materials through our application portal.' },
              { step: '02', icon: 'forum', title: 'Interview Rounds', desc: 'Shortlisted candidates participate in a structured interview process including a panel discussion and a subject-matter presentation.' },
              { step: '03', icon: 'verified_user', title: 'Offer & Onboarding', desc: 'Successful candidates receive a formal offer followed by a comprehensive onboarding programme to set them up for success.' },
            ].map((step, i) => (
              <div
                key={i}
                className="relative rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ backgroundColor: 'var(--md-sys-color-surface-container)', border: '1px solid var(--md-sys-color-outline-variant)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md"
                  style={{ backgroundColor: 'var(--md-sys-color-primary)' }}
                >
                  <span
                    className="material-symbols-rounded text-2xl"
                    style={{ color: 'var(--md-sys-color-on-primary)' }}
                  >
                    {step.icon}
                  </span>
                </div>
                <span
                  className="font-heading text-xs font-bold tracking-widest block mb-2"
                  style={{ color: 'var(--md-sys-color-primary)' }}
                >
                  STEP {step.step}
                </span>
                <h3
                  className="font-heading text-xl font-bold mb-3"
                  style={{ color: 'var(--md-sys-color-on-surface)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-24 relative overflow-hidden"
        style={{ backgroundColor: 'var(--md-sys-color-primary)' }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 70% 30%, white 2px, transparent 2px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2
            className="font-heading text-3xl md:text-5xl font-bold mb-6"
            style={{ color: 'var(--md-sys-color-on-primary)' }}
          >
            Ready to Make Your Mark?
          </h2>
          <p
            className="text-base md:text-lg leading-relaxed mb-10 opacity-90"
            style={{ color: 'var(--md-sys-color-on-primary)' }}
          >
            Join a university that champions innovation, nurtures talent, and creates lasting impact in education and research.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#openings"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: 'var(--md-sys-color-on-primary)', color: 'var(--md-sys-color-primary)' }}
            >
              <span className="material-symbols-rounded text-base">search</span>
              Explore All Roles
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border-2 transition-all duration-200 hover:scale-105"
              style={{ borderColor: 'rgba(255,255,255,0.6)', color: 'var(--md-sys-color-on-primary)', backgroundColor: 'transparent' }}
            >
              <span className="material-symbols-rounded text-base">mail</span>
              Contact HR
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
