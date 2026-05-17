import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | JG University",
  description: "Get in touch with JG University. Reach out via phone, email, or visit our campus.",
};

const contactInfo = [
  {
    icon: "location_on",
    title: "Visit Us",
    lines: ["ASIA Campus, Drive In Rd,", "Thaltej, Ahmedabad - 380054", "Gujarat, India"],
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: "call",
    title: "Call Us",
    lines: ["+91 7567 7567 58", "+91 7567 7567 59", "Mon-Fri, 9 AM - 6 PM"],
    accent: "bg-secondary/10 text-secondary",
  },
  {
    icon: "mail",
    title: "Email Us",
    lines: ["connect@jguni.in", "admissions@jguni.in", "We reply within 24 hours"],
    accent: "bg-tertiary/10 text-tertiary",
  },
];

const officeHours = [
  { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
  { day: "Saturday", time: "10:00 AM - 2:00 PM" },
  { day: "Sunday", time: "Closed" },
];

const socials = [
  { icon: "language", label: "Website", href: "https://jguni.in" },
  { icon: "group", label: "Facebook", href: "https://facebook.com/jguni" },
  { icon: "camera", label: "Instagram", href: "https://instagram.com/jguni" },
  { icon: "work", label: "LinkedIn", href: "https://linkedin.com/school/jguni" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-container/40" />
        <div aria-hidden className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-on-primary/5 blur-3xl" />
        <div aria-hidden className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-primary-container/30 blur-3xl" />
        <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-on-primary/10" />
        <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-on-primary/5" />
        <div className="relative container mx-auto px-4 text-center text-on-primary">
          <div className="inline-flex items-center gap-2 bg-on-primary/10 backdrop-blur-sm border border-on-primary/20 rounded-full px-4 py-1.5 text-sm font-body text-primary-container mb-6">
            <span className="material-symbols-rounded text-base leading-none">support_agent</span>
            We&apos;re here to help
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-4">
            Contact Us
          </h1>
          <p className="text-base md:text-lg font-body text-primary-container/80 max-w-xl mx-auto leading-relaxed">
            We&apos;d love to hear from you. Reach out and let us help you take the next step in your journey.
          </p>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-5">
            {contactInfo.map((item) => (
              <div key={item.title} className="group bg-surface rounded-3xl p-6 shadow-m3-2 hover:shadow-m3-4 border border-outline-variant/50 hover:border-outline-variant transition-all duration-300 text-center">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 transition-transform duration-300 group-hover:scale-110 ${item.accent}`}>
                  <span className="material-symbols-rounded text-3xl leading-none">{item.icon}</span>
                </div>
                <h3 className="text-base font-bold font-heading text-on-surface mb-2">{item.title}</h3>
                <div className="space-y-0.5">
                  {item.lines.map((line, i) => (
                    <p key={line} className={`font-body text-sm ${i === item.lines.length - 1 ? "text-on-surface-variant/70 mt-2 text-xs" : "text-on-surface-variant"}`}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[360px_1fr] gap-8 items-start max-w-6xl mx-auto">
            <aside className="space-y-5">
              <div className="bg-primary-container rounded-3xl p-6 shadow-m3-2">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-rounded text-xl text-on-primary-container leading-none">schedule</span>
                  </div>
                  <h3 className="font-bold font-heading text-on-primary-container text-base">Office Hours</h3>
                </div>
                <div className="space-y-3">
                  {officeHours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center py-2 border-b border-on-primary-container/10 last:border-0">
                      <span className="font-body text-sm text-on-primary-container/80">{day}</span>
                      <span className={`font-body text-sm font-semibold ${time === "Closed" ? "text-error" : "text-on-primary-container"}`}>
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-3xl p-6 shadow-m3-2 border border-outline-variant/50">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <span className="material-symbols-rounded text-xl text-secondary leading-none">share</span>
                  </div>
                  <h3 className="font-bold font-heading text-on-surface text-base">Follow Us</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {socials.map(({ icon, label, href }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 bg-surface-variant/50 hover:bg-primary/10 hover:text-primary border border-outline-variant/50 hover:border-primary/30 rounded-2xl px-3 py-2.5 transition-all duration-200 group">
                      <span className="material-symbols-rounded text-xl text-on-surface-variant group-hover:text-primary transition-colors leading-none">{icon}</span>
                      <span className="font-body text-sm text-on-surface-variant group-hover:text-primary transition-colors font-medium">{label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-secondary rounded-3xl p-6 shadow-m3-2">
                <span className="material-symbols-rounded text-3xl text-on-secondary mb-3 block leading-none">headset_mic</span>
                <h3 className="font-bold font-heading text-on-secondary text-base mb-1">Need Immediate Help?</h3>
                <p className="font-body text-sm text-on-secondary/80 mb-4 leading-relaxed">Our admissions team is available to assist you directly.</p>
                <a href="tel:+917567756758" className="inline-flex items-center gap-2 bg-on-secondary text-secondary rounded-full px-4 py-2 text-sm font-semibold font-body hover:bg-on-secondary/90 transition-colors">
                  <span className="material-symbols-rounded text-base leading-none">call</span>
                  Call Now
                </a>
              </div>
            </aside>

            <div className="bg-surface rounded-3xl shadow-m3-3 border border-outline-variant/50 overflow-hidden">
              <div className="bg-primary-container/30 px-8 py-5 border-b border-outline-variant/40">
                <h2 className="text-2xl font-bold font-heading text-on-surface">Send Us a Message</h2>
                <p className="font-body text-sm text-on-surface-variant mt-1">Fill out the form and we&apos;ll get back to you within 24 hours.</p>
              </div>
              <div className="p-8">
                <form className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block font-body text-sm font-medium text-on-surface">Full Name</label>
                      <div className="relative">
                        <span className="material-symbols-rounded absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-on-surface-variant/60 leading-none pointer-events-none">person</span>
                        <input id="name" type="text" placeholder="Your full name" className="w-full bg-surface-variant/40 border border-outline-variant rounded-2xl pl-11 pr-4 py-3 text-sm font-body text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block font-body text-sm font-medium text-on-surface">Email Address</label>
                      <div className="relative">
                        <span className="material-symbols-rounded absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-on-surface-variant/60 leading-none pointer-events-none">mail</span>
                        <input id="email" type="email" placeholder="you@example.com" className="w-full bg-surface-variant/40 border border-outline-variant rounded-2xl pl-11 pr-4 py-3 text-sm font-body text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block font-body text-sm font-medium text-on-surface">Phone Number</label>
                    <div className="relative">
                      <span className="material-symbols-rounded absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-on-surface-variant/60 leading-none pointer-events-none">call</span>
                      <input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-surface-variant/40 border border-outline-variant rounded-2xl pl-11 pr-4 py-3 text-sm font-body text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="block font-body text-sm font-medium text-on-surface">Subject</label>
                    <div className="relative">
                      <span className="material-symbols-rounded absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-on-surface-variant/60 leading-none pointer-events-none">topic</span>
                      <select id="subject" defaultValue="" className="w-full bg-surface-variant/40 border border-outline-variant rounded-2xl pl-11 pr-10 py-3 text-sm font-body text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                        <option value="" disabled>Select a subject</option>
                        <option>Admission Inquiry</option>
                        <option>Course Information</option>
                        <option>Career / Placement</option>
                        <option>Feedback / Complaint</option>
                        <option>Other</option>
                      </select>
                      <span className="material-symbols-rounded absolute right-3.5 top-1/2 -translate-y-1/2 text-xl text-on-surface-variant/60 leading-none pointer-events-none">expand_more</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block font-body text-sm font-medium text-on-surface">Message</label>
                    <textarea id="message" rows={5} placeholder="Tell us how we can help you..." className="w-full bg-surface-variant/40 border border-outline-variant rounded-2xl px-4 py-3 text-sm font-body text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary py-3.5 rounded-full font-semibold font-body text-base hover:bg-primary/90 active:scale-[0.98] shadow-m3-2 hover:shadow-m3-3 transition-all duration-200">
                    <span className="material-symbols-rounded text-xl leading-none">send</span>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface-variant/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 mb-4">
                <span className="material-symbols-rounded text-2xl text-primary leading-none">location_on</span>
              </div>
              <h2 className="text-2xl font-bold font-heading text-on-surface mb-2">Visit Our Campus</h2>
              <p className="font-body text-on-surface-variant text-sm max-w-md mx-auto">Take a campus tour or meet our admissions team in person. We&apos;d love to show you around.</p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-m3-3 border border-outline-variant/50">
              <div className="flex items-center justify-between bg-surface px-5 py-3.5 border-b border-outline-variant/50">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-rounded text-xl text-primary leading-none">location_on</span>
                  <div>
                    <p className="font-body text-sm font-semibold text-on-surface leading-tight">ASIA Campus, JG University</p>
                    <p className="font-body text-xs text-on-surface-variant leading-tight">Drive In Rd, Thaltej, Ahmedabad - 380054</p>
                  </div>
                </div>
                <a href="https://maps.google.com/?q=JG+University+Ahmedabad" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-full px-4 py-1.5 text-xs font-semibold font-body transition-colors">
                  <span className="material-symbols-rounded text-sm leading-none">open_in_new</span>
                  Open in Maps
                </a>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9013710480647!2d72.50529937532584!3d23.056921879161267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b32e0a44239%3A0x8bfc4f6a1b43c2f0!2sJG%20University!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JG University Campus"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
