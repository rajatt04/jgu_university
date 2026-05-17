import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Faculty | JG University",
  description: "Meet our distinguished faculty members at JG University",
};

interface FacultyMember {
  name: string;
  qualifications: string;
  school: string;
  image: string;
  bio: string;
}

const faculty: FacultyMember[] = [
  { name: "Dr. Aarti Shah", qualifications: "Ph.D", school: "School of Commerce", image: "/images/aarti-1.jpg", bio: "Dr. Aarti Shah is a Ph.D holder. Apart from being a Statistics faculty at JG University, she has worked with other institutions and colleges and has an overall experience of 27 years in teaching." },
  { name: "Dr. Delnaz Jokhi", qualifications: "Ph.D", school: "School of Commerce", image: "/images/delnaz-1.jpg", bio: "Dr. Delnaz Jokhi is a Ph.D holder in Commerce Stream and has 19 years of teaching experience. Her doctoral research is an interdisciplinary study on the impact of demographic transition on economic growth and the stock market of India." },
  { name: "Prof. Dinesh Patel", qualifications: "Ph.D Scholar", school: "School of Commerce", image: "/images/dinesh-1.jpg", bio: "Prof. Dinesh Patel is a PhD Scholar and an Assistant Professor of Economics at JG College of Commerce. He has 12 years of teaching experience and has published research papers and books in economics." },
  { name: "Dr. Hitesh Harwani", qualifications: "Ph.D", school: "School of Management", image: "/images/hitesh-1.png", bio: "Dr. Hitesh Harwani holds a Ph.D degree and is an assistant professor at JG Institute of Business Administration. He has 16 years of teaching experience and deep knowledge in finance related subjects." },
  { name: "CA CPA Harshil Trivedi", qualifications: "CA, CPA (USA)", school: "School of Commerce", image: "/images/harshil-1.jpg", bio: "Harshil Trivedi is a Chartered Accountant and Certified Public Accountant from the USA. He has worked with renowned firms like Deloitte and MBAF (BDO). He has been teaching US CPA and US CMA since 2017." },
  { name: "Prof. Jaydeepsinh Rathod", qualifications: "M.Sc. IT", school: "School of Computing", image: "/images/jaydeep-1.jpg", bio: "Prof. Jaydeepsinh Rathod holds a master degree in Information Technology and is an assistant professor at JG College of Computer Science. He has 11 years of teaching experience in Cloud Computing, Web Technologies, and Data Analytics." },
  { name: "Dr. Jigar Aggarwal", qualifications: "Ph.D", school: "School of Commerce", image: "/images/jigar-1.jpg", bio: "Dr. Jigar Aggarwal is B.Com, M.Com, MPhil and a Ph.D holder. He is an associate professor of accountancy with 21 years of teaching experience. He is also a research guide and guest lecturer." },
  { name: "Dr. Megha Bhatt", qualifications: "Ph.D", school: "School of Commerce", image: "/images/megha-1.jpg", bio: "Dr. Megha Bhatt is a Ph.D holder and assistant professor of Economics. She has around 20 years of teaching experience and has published many papers and books on economic topics." },
  { name: "Dr. Minnie Mattheew", qualifications: "Ph.D", school: "School of Commerce", image: "/images/faculty/minnie-mattheew.jpg", bio: "Dr. Minnie Mattheew is Ph.D qualified and Director of JG Institute of English and Professional Studies. She has 24 years of teaching experience and was awarded the Dr. APJ Abdul Kalam Lifetime Achievement Award in 2020." },
  { name: "Dr. Mona Shah", qualifications: "Ph.D", school: "School of Computing", image: "/images/mona-1.jpg", bio: "Dr. Mona Shah is a Ph.D in Computer Science and assistant professor with 17 years of teaching experience. Handles subjects including Data Structure, Programming in C, DBMS, Data Mining, and Web Technologies." },
  { name: "Dr. Namika Patel", qualifications: "Ph.D", school: "School of Management", image: "/images/namika-1.png", bio: "Dr. Namika Patel is a Ph.D scholar and principal of school of management. She has overall experience of 20 years and expertise in Principles of Management, HRM, and Organizational Behavior." },
  { name: "Prof. Niku Brahmbhatt", qualifications: "M.C.A.", school: "School of Computing", image: "/images/niku-1.jpg", bio: "Prof. Niku Brahmbhatt holds a master degree in Computer Applications and has 22 years of teaching experience. Expertise in OSOA, HTML, DBMS, Core Java, and Web Application Development." },
  { name: "Prof. Nirali Kansara", qualifications: "M.C.A.", school: "School of Computing", image: "/images/nirali-1.jpg", bio: "Prof. Nirali Kansara holds bachelors and master's degree in computer application. Has 12 years of teaching experience with expertise in C++, C#.Net, VB.Net, Computer Network, DBMS, and Software Testing." },
  { name: "Dr. Pratik Darji", qualifications: "Ph.D", school: "School of Management", image: "/images/pratik-1.jpg", bio: "Dr. Pratik Darji holds a Ph.D in Management with around 10 years of teaching experience. Expertise in Marketing Management, Indian Financial System, International Business, and Research Methodology." },
  { name: "Dr. S Pushpalatha", qualifications: "Ph.D", school: "School of Computing", image: "/images/pushpa-1.jpg", bio: "Dr. Pushpalatha S is Director at JG College of Computer Applications with 18+ years of experience. Completed Ph.D in Machine Learning with research publications in SCOPUS and SCI journals." },
  { name: "Dr. Sanjay Christian", qualifications: "Ph.D", school: "School of Management", image: "/images/sanjay-1.png", bio: "Dr. Sanjay Christian is an Assistant Professor of Statistics with 15 years of experience teaching Statistics and Data Analysis to UG and PG students." },
  { name: "CA Parag Soni", qualifications: "CA", school: "School of Commerce", image: "/images/parag-1.png", bio: "CA Parag Soni is a practicing chartered accountant with over 17 years of experience and 19 years of teaching experience in management accounting, financial accounting, and taxation." },
  { name: "Dr. Urvi Gajjar", qualifications: "Ph.D", school: "School of Commerce", image: "/images/urvi-1.jpg", bio: "Dr. Urvi Gajjar holds a Ph.D degree with around 6 years of experience in teaching accounting and auditing subjects." },
  { name: "Dr. Vaibhav Shah", qualifications: "Ph.D", school: "School of Management", image: "/images/vaibhav-1.jpg", bio: "Dr. Vaibhav Shah holds a Ph.D in Statistics with 22 years of experience. Expertise in quantitative techniques, operation research, mathematics, statistics, and data analytics." },
  { name: "Dr. Vishwa Deuskar", qualifications: "Ph.D", school: "School of Commerce", image: "/images/vishva-1.jpg", bio: "Dr. Vishwa Deuskar holds a Ph.D degree and teaches accounting and management related subjects. She has published research papers and has been teaching for 6 years." },
  { name: "Prof. Pavan Dhodia", qualifications: "M.Com", school: "School of Commerce", image: "/images/pavan-1.jpg", bio: "Prof. Pavan Dhodia is a distinguished professional with a master's degree in commerce and six years of experience in the field." },
  { name: "Dr. Vishvas Shah", qualifications: "Ph.D", school: "School of Commerce", image: "/images/vishvas-1.jpg", bio: "Dr. Vishvas Shah possesses a Ph.D in accountancy with several years of experience. He holds a Masters degree in commerce and has expertise in Direct and Indirect Tax." },
  { name: "Mr. Diwakar Kumar", qualifications: "M.Phil", school: "School of Management", image: "/images/faculty/diwakar-kumar.jpg", bio: "Mr. Diwakar Kumar has submitted his Ph.D thesis at Central University of Gujarat. He has expertise in Public Policy, Science Technology and Society Studies, and Rural Sociology." },
  { name: "Prof. Manali Jain", qualifications: "Ph.D Scholar", school: "School of Management", image: "/images/faculty/manali-jain.jpg", bio: "Prof. Manali Jain is a Ph.D scholar in commerce with a Master's degree and over 5 years of teaching experience. Expertise in finance, strategic management, investment, and insurance." },
  { name: "CS Hardik Panchmatia", qualifications: "CS, Ph.D Scholar", school: "School of Management", image: "/images/faculty/hardik-panchmatia.jpg", bio: "CS Hardik Panchmatia holds multiple degrees in management, commerce, and law. He is a qualified CS and has worked as an Academic Associate at IIMA." },
  { name: "Prof. Nilesh Taware", qualifications: "M.C.A.", school: "School of Computing", image: "/images/faculty/nilesh-taware.jpg", bio: "Prof. Nilesh Taware has a Master's degree in Computer Applications and over 12 years of experience in Android, UI Development, Java, PHP, HTML5, and Bootstrap." },
  { name: "Dr. Niki Sharma", qualifications: "Ph.D", school: "School of Management", image: "/images/faculty/niki-sharma.jpg", bio: "Dr. Niki Sharma holds a Ph.D degree in Commerce with over five years of teaching experience. She has published research papers focused on GST and the Indian Economy." },
  { name: "Prof. Meenaxi Malla", qualifications: "M.C.A.", school: "School of Computing", image: "/images/faculty/meenaxi-malla.jpg", bio: "Prof. Meenaxi has a master's degree in Computer Application with over 3 years of experience in Technical Analysis, Cyber Security, and web development." },
  { name: "Prof. Hetal Gadhavi", qualifications: "Ph.D Scholar", school: "Librarian", image: "/images/faculty/hetal-gadhavi.jpg", bio: "Prof. Hetal Gadhavi holds a master's degree in Library and Information Science with over 9 years of experience as Head of the Library Department." },
  { name: "Prof. Janvi Solanki", qualifications: "M.C.A.", school: "School of Computing", image: "/images/faculty/janvi.jpg", bio: "Prof. Janvi Solanki holds a master degree in Computer Applications with expertise in Web Design, Python Programming, Network & Cyber Security, Cloud Computing, and Machine Learning." },
  { name: "Prof. Shreya Pota", qualifications: "Ph.D Scholar", school: "School of Computing", image: "/images/faculty/shreya-pota.jpg", bio: "Prof. Shreya Pota is a Ph.D scholar holding master's degrees in performing arts and commerce with specialization in statistics. Over five years of teaching experience." },
  { name: "Prof. Shreyas Trivedi", qualifications: "M.C.A.", school: "School of Computing", image: "/images/faculty/shreyas-trivedi.jpg", bio: "Prof. Shreyas is a proficient Front End Developer skilled in HTML, CSS, JavaScript, Bootstrap, and ReactJS, with a foundation in Python." },
  { name: "Prof. Jaini Shah", qualifications: "Ph.D Scholar", school: "School of Management", image: "/images/faculty/jaini-shah.jpg", bio: "Prof. Jaini Shah is pursuing her Ph.D in Accountancy at Gujarat University. She has qualified UGC NET in Commerce and has published research papers in UGC CARE journals." },
  { name: "Prof. Sanjana Jayswal", qualifications: "M.C.A.", school: "School of Computing", image: "/images/faculty/sanjana-jayswal.jpg", bio: "Prof. Sanjana Jayswal holds a master degree in Computer Applications with expertise in computing and technology education." },
];

const schools = Array.from(new Set(faculty.map((f) => f.school))).sort();

const schoolIconMap: Record<string, string> = {
  "School of Commerce": "account_balance",
  "School of Management": "business_center",
  "School of Computing": "computer",
  "Librarian": "local_library",
};

const lowResImages = new Set([
  "/images/faculty/diwakar-kumar.jpg",
  "/images/faculty/hardik-panchmatia.jpg",
  "/images/faculty/hetal-gadhavi.jpg",
  "/images/faculty/manali-jain.jpg",
  "/images/faculty/meenaxi-malla.jpg",
  "/images/faculty/niki-sharma.jpg",
  "/images/faculty/nilesh-taware.jpg",
]);

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((n) => n !== "Dr." && n !== "Prof." && n !== "Mr." && n !== "CA" && n !== "CPA" && n !== "CS")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function extractYears(bio: string): string | null {
  const match = bio.match(/(\d+)\s*years?\s*(of)?\s*(experience|teaching)/i);
  return match ? `${match[1]} years` : null;
}

export default function FacultyPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--md-sys-color-surface)" }}>
      <section className="relative overflow-hidden" style={{
        background: "linear-gradient(135deg, var(--md-sys-color-primary) 0%, var(--md-sys-color-secondary) 60%, var(--md-sys-color-tertiary) 100%)"
      }}>
        <img src="/images/campus/7.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "var(--md-sys-color-tertiary)" }} />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: "var(--md-sys-color-primary-container)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-medium font-body" style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.95)", border: "1px solid rgba(255,255,255,0.2)" }}>
            <span className="material-symbols-rounded text-[16px]">groups</span>
            Meet Our Educators
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl" style={{ color: "var(--md-sys-color-on-primary)" }}>
            Our Distinguished
            <span className="block" style={{ color: "var(--md-sys-color-primary-container)" }}>Faculty</span>
          </h1>
          <p className="font-body text-base sm:text-lg mt-4 max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.80)" }}>
            Passionate educators and industry experts dedicated to shaping the next generation of leaders, innovators, and professionals.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <div className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-body text-sm font-semibold shadow-lg" style={{ background: "var(--md-sys-color-primary-container)", color: "var(--md-sys-color-on-primary-container)" }}>
              <span className="material-symbols-rounded text-[18px]">person</span>
              {faculty.length} Faculty Members
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-body text-sm font-semibold" style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)" }}>
              <span className="material-symbols-rounded text-[18px]">domain</span>
              {schools.length} Schools
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        {schools.map((school) => {
          const members = faculty.filter((f) => f.school === school);
          const icon = schoolIconMap[school] ?? "school";
          const schoolColors: Record<string, string> = {
            "School of Commerce": "var(--md-sys-color-primary)",
            "School of Management": "var(--md-sys-color-secondary)",
            "School of Computing": "var(--md-sys-color-tertiary)",
            "Librarian": "var(--md-sys-color-primary)",
          };
          const accentColor = schoolColors[school] ?? "var(--md-sys-color-primary)";
          const containerColors: Record<string, string> = {
            "School of Commerce": "var(--md-sys-color-primary-container)",
            "School of Management": "var(--md-sys-color-secondary-container)",
            "School of Computing": "var(--md-sys-color-tertiary-container)",
            "Librarian": "var(--md-sys-color-primary-container)",
          };
          const iconBg = containerColors[school] ?? "var(--md-sys-color-primary-container)";

          return (
            <section key={school}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0" style={{ background: iconBg }}>
                  <span className="material-symbols-rounded text-2xl" style={{ color: accentColor, fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>{icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold" style={{ color: "var(--md-sys-color-on-surface)" }}>{school}</h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold font-body flex-shrink-0" style={{ background: "var(--md-sys-color-surface-container-high)", color: "var(--md-sys-color-on-surface-variant)" }}>
                  <span className="material-symbols-rounded text-[14px]">people</span>
                  {members.length} {members.length === 1 ? "Member" : "Members"}
                </span>
              </div>

              <div className="h-px w-full mb-8 rounded-full" style={{ background: `linear-gradient(to right, ${accentColor}40, transparent)` }} />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {members.map((member) => {
                  const isLowRes = lowResImages.has(member.image);
                  const initials = getInitials(member.name);
                  const years = extractYears(member.bio);

                  if (isLowRes) {
                    return (
                      <div key={member.name} className="group relative rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col" style={{ background: "var(--md-sys-color-surface-container-low)", borderColor: "var(--md-sys-color-outline-variant)" }}>
                        <div className="relative flex flex-col items-center pt-6 pb-4 px-4" style={{ background: "linear-gradient(135deg, var(--md-sys-color-primary-container) 0%, var(--md-sys-color-surface-container) 100%)" }}>
                          <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 50% 60%, var(--md-sys-color-primary) 0%, transparent 70%)", filter: "blur(24px)" }} />
                          <div className="relative z-10 w-20 h-20 rounded-full ring-4 ring-white/40 shadow-lg overflow-hidden flex-shrink-0">
                            <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                            <div className="absolute inset-0 rounded-full" style={{ backdropFilter: "blur(0.5px)" }} />
                          </div>
                          <div className="relative z-10 mt-3 px-3 py-0.5 rounded-full text-xs font-semibold font-body tracking-wider uppercase" style={{ background: "var(--md-sys-color-primary-container)", color: "var(--md-sys-color-on-primary-container)" }}>
                            {initials}
                          </div>
                        </div>
                        <div className="flex flex-col flex-1 p-4 gap-2">
                          <div>
                            <h3 className="font-heading text-sm font-bold leading-snug" style={{ color: "var(--md-sys-color-on-surface)" }}>{member.name}</h3>
                            <span className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold font-body px-2.5 py-0.5 rounded-full" style={{ background: "var(--md-sys-color-surface-container)", color: "var(--md-sys-color-primary)" }}>
                              <span className="material-symbols-rounded text-[12px]">verified</span>
                              {member.qualifications}
                            </span>
                          </div>
                          <p className="font-body text-xs leading-relaxed line-clamp-3 mt-1" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                            {member.bio}
                          </p>
                          {years && (
                            <div className="flex items-center gap-1 mt-auto pt-2">
                              <span className="material-symbols-rounded text-[14px]" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>schedule</span>
                              <span className="font-body text-xs" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>{years}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={member.name} className="group relative rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col" style={{ background: "var(--md-sys-color-surface-container-low)", borderColor: "var(--md-sys-color-outline-variant)" }}>
                      <div className="relative aspect-square w-full overflow-hidden">
                        <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: "linear-gradient(to top, var(--md-sys-color-surface-container-low), transparent)" }} />
                        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold font-body shadow" style={{ background: "var(--md-sys-color-primary-container)", color: "var(--md-sys-color-on-primary-container)" }}>
                          <span className="material-symbols-rounded text-[13px]">verified</span>
                          {member.qualifications}
                        </div>
                      </div>
                      <div className="flex flex-col flex-1 p-4 gap-2">
                        <h3 className="font-heading text-sm font-bold leading-snug" style={{ color: "var(--md-sys-color-on-surface)" }}>{member.name}</h3>
                        <p className="font-body text-xs leading-relaxed line-clamp-3" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                          {member.bio}
                        </p>
                        {years && (
                          <div className="flex items-center gap-1 mt-auto pt-2">
                            <span className="material-symbols-rounded text-[14px]" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>schedule</span>
                            <span className="font-body text-xs font-medium" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>{years}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section style={{ background: "linear-gradient(135deg, var(--md-sys-color-primary-container) 0%, var(--md-sys-color-tertiary-container) 100%)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold" style={{ color: "var(--md-sys-color-on-surface)" }}>Our Collective Impact</h2>
            <p className="font-body text-sm mt-2" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>Decades of dedication, research, and academic excellence</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: "menu_book", label: "Combined Teaching Years", value: "500+" },
              { icon: "science", label: "Research Publications", value: "100+" },
              { icon: "emoji_events", label: "Industry Awards", value: "20+" },
              { icon: "hub", label: "Partner Institutions", value: "15+" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-3xl p-6 flex flex-col items-center text-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ background: "var(--md-sys-color-surface)" }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "var(--md-sys-color-primary-container)", color: "var(--md-sys-color-on-primary-container)" }}>
                  <span className="material-symbols-rounded text-2xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>{stat.icon}</span>
                </div>
                <div>
                  <p className="font-heading text-3xl font-bold" style={{ color: "var(--md-sys-color-primary)" }}>{stat.value}</p>
                  <p className="font-body text-sm mt-1" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
