export interface Course {
  slug: string;
  title: string;
  subtitle: string;
  school: string;
  duration: string;
  eligibility: string;
  commencement: string;
  description: string;
  fee: string;
  eligibilityDetails: string[];
  openCategory: string;
  reservedCategory: string;
  highlights: string[];
  objectives: string[];
  outcomes: string[];
  advantages: { title: string; description: string }[];
  category: 'engineering' | 'management' | 'commerce' | 'computing' | 'science' | 'law' | 'interior-design' | 'aviation' | 'doctoral' | 'other';
}

export const courses: Course[] = [
  {
    slug: "b-tech",
    title: "B.Tech - Computer Science & Engineering",
    subtitle: "Bachelor of Technology - Computer Science & Engineering",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's School of Engineering B.Tech-Computer Science and Engineering is a 4-year, 8-semester programme designed to equip students with comprehensive knowledge of computer science and information technology and prepare them to be industry ready. The curriculum covers topics such as programming languages, web design, algorithms, operating systems, computer architecture, computer networks, database systems, network and information security, web technologies, software engineering, network and information security, mobile application development, and cloud computing. The faculty members are highly experienced professionals and experts who bring practical experience and perspectives to the classroom. The programme prioritizes experiential learning, through internships, capstone projects, and other hands-on opportunities. The programme emphasizes developing critical thinking, problem-solving, and teamwork skills which are essential in the IT field.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Programme designed as per National Education Policy 2020",
      "Cutting-edge curriculum prepared by experts",
      "Course-embedded capstone projects",
      "Experiential learning through Industrial internships, boot camps, and workshops",
      "Focus on research-based learning",
      "Exposure to the latest computer technologies and their applications",
      "Practical-based and project-based teaching methodology",
      "Interaction with industry experts through events and seminars",
      "Focus on summative assessment i.e. Continuous evaluation to monitor students' conceptual clarity and practical skills",
      "Continuous mentoring of students for career advancement"
    ],
    objectives: [
      "To provide a comprehensive education in computer science and engineering concepts, theories, and practices",
      "To develop problem-solving skills and creativity, so they can apply technology to solve real-world problems",
      "To equip necessary skills to design, develop, and maintain computer software and hardware systems",
      "To impart knowledge of computer networks, operating systems, databases, and other computer systems technologies",
      "To familiarize with emerging technologies, such as artificial intelligence and machine learning, and their potential applications",
      "To prepare students for careers in the computer industry, government, and academia, and to meet the evolving demands of the technology sector",
      "To foster a lifelong passion for learning and an understanding of the ethical and social implications of technology"
    ],
    outcomes: [
      "Ability of building an opportunity for successful career in the technology industry",
      "Attain problem solving and critical thinking skills",
      "Understanding of computer organization and architecture and design, develop and maintain computer software and hardware systems",
      "Ability to design and analyze algorithms",
      "The ability to contribute to the society by developing new technologies that solve societal problems",
      "Lifelong learning and professional development by keeping up with the evolving technologies"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Distinguished professors leading academic excellence through their expertise and dedicated teaching" },
      { title: "Smart Classroom", description: "Cutting-edge learning spaces equipped with advanced technology to enhance interactive and dynamic education" },
      { title: "World Class Lab", description: "State-of-the-art Lab facilities fostering innovation and scientific breakthroughs at the highest level" },
      { title: "Placement Focus", description: "Dedicated efforts to ensure students' successful career placement through targeted programs and support" },
      { title: "International opportunities", description: "Wide range of global experiences through the programme enabling students to explore diverse cultures and expand their horizons" },
      { title: "JGiet Status", description: "Our doors are always open for the life long learner in you, with special advantage as a JGiet" }
    ],
    category: "engineering"
  },
  {
    slug: "b-tech-it",
    title: "B.Tech - Information Technology",
    subtitle: "Bachelor of Technology - Information Technology",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in Information Technology is a 4-year, 8-semester programme designed to equip students with comprehensive knowledge of information technology and prepare them to be industry ready. The curriculum covers topics such as programming, database systems, networking, web technologies, cybersecurity, and cloud computing. The programme emphasizes experiential learning through internships, capstone projects, and hands-on opportunities.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Programme designed as per National Education Policy 2020",
      "Cutting-edge curriculum prepared by experts",
      "Course-embedded capstone projects",
      "Experiential learning through industrial internships, boot camps, and workshops",
      "Focus on research-based learning",
      "Exposure to the latest computer technologies and their applications",
      "Practical-based and project-based teaching methodology"
    ],
    objectives: [
      "To provide comprehensive education in information technology concepts and practices",
      "To develop problem-solving skills for real-world technology challenges",
      "To equip skills for designing, developing, and maintaining IT systems",
      "To impart knowledge of networks, databases, and cybersecurity"
    ],
    outcomes: [
      "Ability to build a successful career in the IT industry",
      "Attain problem solving and critical thinking skills",
      "Understanding of computer systems and networking",
      "Ability to design and implement IT solutions"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Distinguished professors leading academic excellence" },
      { title: "Smart Classroom", description: "Cutting-edge learning spaces with advanced technology" },
      { title: "World Class Lab", description: "State-of-the-art lab facilities" },
      { title: "Placement Focus", description: "Dedicated career placement support" }
    ],
    category: "engineering"
  },
  {
    slug: "b-tech-cse-ai-ml",
    title: "B.Tech - CSE (AI & ML)",
    subtitle: "B.Tech - Computer Science Engineering in Artificial Intelligence & Machine Learning",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in CSE with specialization in Artificial Intelligence & Machine Learning is a 4-year, 8-semester programme focused on AI, ML, deep learning, neural networks, natural language processing, and computer vision. Students gain hands-on experience with industry-standard tools and frameworks.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Specialized curriculum in AI & ML",
      "Hands-on experience with TensorFlow, PyTorch, and other ML frameworks",
      "Industry-aligned capstone projects",
      "Experiential learning through internships",
      "Research-based learning approach"
    ],
    objectives: [
      "To provide in-depth knowledge of AI and ML concepts",
      "To develop skills in building intelligent systems",
      "To prepare students for careers in AI-driven industries",
      "To foster innovation in machine learning applications"
    ],
    outcomes: [
      "Ability to design and deploy ML models",
      "Proficiency in AI frameworks and tools",
      "Problem-solving skills for complex AI challenges",
      "Career readiness in AI and data science roles"
    ],
    advantages: [
      { title: "Expert Faculty", description: "AI and ML specialists with industry experience" },
      { title: "Smart Classroom", description: "Advanced learning environment" },
      { title: "World Class Lab", description: "AI and ML research facilities" },
      { title: "Placement Focus", description: "Dedicated career support in AI domain" }
    ],
    category: "engineering"
  },
  {
    slug: "b-tech-cse-ai",
    title: "B.Tech - CSE (AI)",
    subtitle: "B.Tech - Computer Science Engineering in Artificial Intelligence",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in CSE with specialization in Artificial Intelligence is a 4-year programme focused on AI technologies, intelligent systems, robotics, and cognitive computing. The curriculum blends core computer science with advanced AI specialization.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Specialized AI curriculum",
      "Hands-on projects in AI and robotics",
      "Industry partnerships for practical exposure",
      "Research opportunities in AI"
    ],
    objectives: [
      "To provide comprehensive AI education",
      "To develop intelligent system building skills",
      "To prepare for AI research and development careers"
    ],
    outcomes: [
      "Proficiency in AI technologies",
      "Ability to develop intelligent solutions",
      "Career readiness in AI domain"
    ],
    advantages: [
      { title: "Expert Faculty", description: "AI specialists with research background" },
      { title: "Smart Classroom", description: "Technology-enabled learning" },
      { title: "Research Opportunities", description: "Cutting-edge AI research" }
    ],
    category: "engineering"
  },
  {
    slug: "b-tech-cse-big-data-analytics",
    title: "B.Tech - CSE (Big Data Analytics)",
    subtitle: "B.Tech - Computer Science Engineering in Big Data Analytics",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in CSE with specialization in Big Data Analytics is a 4-year programme covering data mining, statistical analysis, Hadoop, Spark, data visualization, and large-scale data processing technologies.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Big Data analytics specialization",
      "Hands-on with Hadoop, Spark, and modern data tools",
      "Industry-aligned projects",
      "Data science and analytics focus"
    ],
    objectives: [
      "To provide in-depth big data analytics knowledge",
      "To develop data-driven decision making skills",
      "To prepare for data engineering and analytics careers"
    ],
    outcomes: [
      "Proficiency in big data technologies",
      "Ability to analyze large datasets",
      "Career readiness in data analytics"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Data science specialists" },
      { title: "Advanced Labs", description: "Big data infrastructure" },
      { title: "Industry Connect", description: "Partnerships with data-driven companies" }
    ],
    category: "engineering"
  },
  {
    slug: "b-tech-computer-engineering",
    title: "B.Tech Computer Engineering",
    subtitle: "Bachelor of Technology in Computer Engineering",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in Computer Engineering is a comprehensive programme covering computer hardware, software, networking, and embedded systems. Students gain expertise in both theoretical foundations and practical applications.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive computer engineering curriculum",
      "Hardware and software integration focus",
      "Embedded systems and IoT exposure",
      "Industry-relevant projects"
    ],
    objectives: [
      "To provide broad computer engineering education",
      "To develop hardware-software co-design skills",
      "To prepare for diverse engineering careers"
    ],
    outcomes: [
      "Understanding of computer architecture and design",
      "Ability to develop integrated systems",
      "Career readiness in computer engineering"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Experienced engineering professors" },
      { title: "Modern Labs", description: "State-of-the-art engineering labs" },
      { title: "Placement Support", description: "Dedicated career services" }
    ],
    category: "engineering"
  },
  {
    slug: "btech-artificial-intelligence",
    title: "B.Tech Artificial Intelligence",
    subtitle: "Bachelor of Technology in Artificial Intelligence",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in Artificial Intelligence is a specialized programme focused on AI technologies, machine learning, deep learning, natural language processing, and computer vision. The curriculum emphasizes practical AI application development.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Dedicated AI programme",
      "Practical ML and deep learning projects",
      "Industry collaboration for real-world exposure",
      "Research opportunities in AI"
    ],
    objectives: [
      "To provide specialized AI education",
      "To develop advanced ML and DL skills",
      "To prepare for AI research and development"
    ],
    outcomes: [
      "Proficiency in AI/ML technologies",
      "Ability to build intelligent applications",
      "Career readiness in AI industry"
    ],
    advantages: [
      { title: "Expert Faculty", description: "AI specialists" },
      { title: "Advanced Labs", description: "GPU-enabled AI labs" },
      { title: "Industry Partnerships", description: "Collaboration with AI companies" }
    ],
    category: "engineering"
  },
  {
    slug: "btech-data-science",
    title: "B.Tech Data Science",
    subtitle: "Bachelor of Technology in Data Science",
    school: "JG University's School of Engineering",
    duration: "4 years, 8 semesters",
    eligibility: "Qualified Class 12 with PCM",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Tech in Data Science is a comprehensive programme covering statistics, machine learning, data mining, data visualization, and big data analytics. Students gain hands-on experience with industry-standard data science tools.",
    fee: "Rs 39,375/- per semester (as per FRC)",
    eligibilityDetails: [
      "Shall have passed the HSC examination (10+2) or equivalent from a recognized board with Physics, Chemistry and Mathematics as compulsory subjects"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive data science curriculum",
      "Hands-on with Python, R, and analytics tools",
      "Industry-aligned projects",
      "Focus on statistical and computational methods"
    ],
    objectives: [
      "To provide thorough data science education",
      "To develop analytical and statistical skills",
      "To prepare for data science careers"
    ],
    outcomes: [
      "Proficiency in data analysis and modeling",
      "Ability to derive insights from data",
      "Career readiness in data science"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Data science professionals" },
      { title: "Computing Infrastructure", description: "High-performance computing facilities" },
      { title: "Industry Projects", description: "Real-world data science projects" }
    ],
    category: "engineering"
  },
  {
    slug: "bba",
    title: "BBA (Hons)",
    subtitle: "Bachelor of Business Administration",
    school: "JG University's School of Management",
    duration: "BBA - 3 Years | BBA (Hons) - 4 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's BBA(Hons) is a 4-year, 8-semester programme that offers an option to take an exit after the third year with a BBA degree. The programme provides comprehensive knowledge in management, incorporating elements of liberal studies and technology. Students gain knowledge and skills through interactive and dynamic classroom sessions and can apply their learnings through capstone projects, industrial immersion programs, and internships. The faculty members are academic and industry experts who bring their real-world experiences and perspectives to the classroom. The programme also focuses on developing students' problem-solving, critical thinking, and decision-making abilities and fostering an entrepreneurial mindset. Additionally, students are encouraged to develop leadership, communication, and teamwork skills. The objective of this programme is to create 'Whole Brain Change Makers' - leaders who are innovative thinkers and socially conscious individuals who bring change to their industries and society.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission in BBA | BBA (Hons) shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Programme designed as per National Education Policy 2020",
      "Innovative curriculum blending Management, Liberal and Technology",
      "Experiential learning through Industrial internships, boot camps and workshops",
      "Course-embedded capstone projects",
      "Value-based education through Rural Immersion Programme",
      "Focus on summative assessment i.e. continuous evaluation throughout the programme",
      "Accelerated career growth with the dedicated career management team",
      "Multiple entry and exit options allowed based on National Education Policy"
    ],
    objectives: [
      "Expose the students to the challenges in the emerging competitive business environment in an increasingly globalized world",
      "Develop critical thinking and analytical skills to solve real-life business problems",
      "Develop evaluation skills for launching new ventures and managing enterprises for growth, development, and diversification",
      "Inculcate among the students the qualities of a dynamic manager, capable of taking various decisions and communicating effectively with different groups of people",
      "Equip for career opportunities in Marketing, Finance, Human Resource Management, Entrepreneurship, and Business Analytics",
      "Explore careers and gain experience through co-op jobs",
      "Develop in students professionalism, leadership, and effective communication skills in order to manage and collaborate in diverse work environments",
      "Develop students as management professionals with the right kind of values, ethics, and attitude required for being socially responsible citizens"
    ],
    outcomes: [
      "Acquire the ability to evaluate the economic, legal, and business environment",
      "Develop critical thinking and analytical skills",
      "Develop the ability to take calculated risks and cope with uncertainties",
      "Develop multi-functional management skills",
      "Develop leadership and teamwork skills",
      "Gain skills to become a socially responsible and ethical manager"
    ],
    advantages: [
      { title: "Module-Based Learning", description: "Programmes segmented into modules for easy learning" },
      { title: "Cutting Edge Curriculum", description: "Latest curriculum developed by experts providing real-life business exposure" },
      { title: "Campus Network", description: "Exposure to peers from diverse backgrounds and industry practitioners" },
      { title: "Exposure to Industry", description: "Extensive internships for hands-on experience and market readiness" },
      { title: "Capstone Projects", description: "Applying theoretical knowledge in practice" },
      { title: "Continuous Evaluation", description: "Monitor student's conceptual clarity and practical skills regularly" },
      { title: "JGiet Status", description: "Lifelong learning advantage as a JGiet" }
    ],
    category: "management"
  },
  {
    slug: "bca",
    title: "BCA (Hons)",
    subtitle: "Bachelor of Computer Applications",
    school: "JG University's School of Computing",
    duration: "BCA - 3 Years | BCA (Hons) - 4 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's BCA(Hons) is a four-year, eight-semester programme that offers an option to take an exit after the third year with a BCA degree. The programme is designed to provide students with a strong computer science and technology foundation and the ability to apply this knowledge to real-world problems. The curriculum includes courses in programming languages, data structures, algorithms, databases, computer networks, and software engineering. Students also gain exposure to emerging technologies such as AI, Machine Learning, Cloud Computing, Cybersecurity, and IoT, giving them an advantage in the job market as these are in-demand skills. The programme focuses on preparing students for the industry by developing their proficiency in the latest computing technologies, with an emphasis on experiential learning through capstone projects, workshops, and industrial internships.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission in the BCA | BCA (Hons) shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Programme designed as per National Education Policy 2020",
      "Innovative curriculum blending Liberal and Technology",
      "Programme embedded capstone projects",
      "Experiential learning through Industrial internships, boot camps, and workshops",
      "Focus on research-based learning",
      "Exposure to the latest computer technologies and their applications",
      "Practical-based and project-based teaching methodology",
      "Interaction with the industry experts through events and seminars",
      "Focus on summative assessment i.e. Continuous evaluation",
      "Continuous mentoring of students for career advancement",
      "Multiple entry and exit options allowed based on National Education Policy"
    ],
    objectives: [
      "Impart a thorough understanding of computer applications by studying topics such as data structures, databases, algorithms, operating systems",
      "Develop the skills required to work on industry projects across various domains",
      "Gain expertise in the latest technologies used to create robust software and mobile products",
      "Learn technologies like Data Science, AI-ML, Deep Learning, Blockchain, and IoT",
      "Impart practical knowledge through hands-on experience and industry-related capstone projects",
      "Provide opportunities to cultivate teamwork, professionalism, leadership, and communication skills"
    ],
    outcomes: [
      "Ability to apply knowledge of programming languages for designing and developing web and mobile applications",
      "Familiarity with computer and technology basics and their impact on IT sector",
      "Understanding of Data Science, AI-ML, and Deep Learning concepts",
      "Gain soft skills and professional ethics for team performance",
      "Achieve interpersonal, communication, technological, and leadership skills"
    ],
    advantages: [
      { title: "Module-Based Learning", description: "Programmes segmented into modules for easy learning" },
      { title: "Cutting Edge Curriculum", description: "Latest curriculum developed by experts" },
      { title: "Capstone Projects", description: "Applying theoretical knowledge in practice" },
      { title: "Campus Network", description: "Exposure to diverse peers and industry mentors" },
      { title: "Exposure to Industry", description: "Industrial internships for corporate experience" },
      { title: "Continuous Evaluation", description: "Regular monitoring of conceptual clarity" },
      { title: "JGiet Status", description: "Lifelong learning advantage" }
    ],
    category: "computing"
  },
  {
    slug: "mba",
    title: "MBA",
    subtitle: "Master of Business Administration",
    school: "JG University's School of Management",
    duration: "2 Years",
    eligibility: "Bachelor's degree in any field",
    commencement: "2024-25 Academic Year",
    description: "JG University's School of Management MBA is a 2-year, 4-semester programme that aims to provide students with a comprehensive understanding of business and management. The curriculum combines elements of management, liberal studies, and technology with an emphasis on building a solid foundation in core management concepts. The pedagogy is designed to enhance students' critical thinking, problem-solving, and decision-making abilities. The programme encourages a dynamic and participative classroom learning experience through case study discussions, roleplays, and live presentations. The faculties are highly experienced professionals and experts, who bring real-world experience and perspectives to the classroom. The programme provides students with the opportunity to gain real-world experience through corporate internships and capstone projects, which help them develop teamwork, professionalism, formal communication, and professional attitude.",
    fee: "Rs 42,525/- per semester (as per FRC)",
    eligibilityDetails: [
      "CMAT / CAT / GMAT / GRE / JG University's Entrance Test (JGET)",
      "The candidate must hold a Bachelor's Degree with at least 50% marks (45% for reserved category) or an equivalent CGPA in any discipline",
      "The Bachelor's degree or equivalent qualification must entail a minimum of three years of education after completing higher secondary schooling (10+2) or equivalent"
    ],
    openCategory: "50%",
    reservedCategory: "45%",
    highlights: [
      "Innovative curriculum blending Management, Liberal and Technology",
      "Experiential learning through Industrial internships, boot camps and workshops",
      "Course-embedded capstone projects",
      "Interaction with the finest in the industry through events and seminars",
      "Focus on summative assessment i.e. continuous evaluation throughout the programme",
      "Accelerated career growth with the dedicated career management team"
    ],
    objectives: [
      "Ability to synthesize knowledge of various functional areas of management in response to current and emerging business challenges",
      "Equip students to become dynamic managers capable of taking various decisions and communicating effectively with different groups",
      "Encourage proactive thinking to perform effectively in the dynamic socio-economic and business ecosystem",
      "Equip for career opportunities in Marketing, Finance, Human Resource Management, Entrepreneurship, and Business Analytics",
      "Prepare students to deal with complex management-level issues and decision-making",
      "Develop students as management professionals with the right kind of values, ethics, and attitude",
      "Ensure students develop teamwork, professionalism, leadership, and effective communication skills"
    ],
    outcomes: [
      "Develop business skills to make strategic and profitable decisions during challenging business situations",
      "Attain problem-solving, decision making and critical thinking skills",
      "Ability to take calculated risks and cope with uncertainties",
      "Ability to evaluate the economic, legal, and business environment",
      "Equip students to become dynamic managers capable of effective decision making and communication",
      "Equip students with the robust skill set required for navigating the corporate and industrial sectors",
      "Evaluate different business issues through an integrated approach using the latest technology"
    ],
    advantages: [
      { title: "Module-Based Learning", description: "Programmes divided into modules for easy learning" },
      { title: "Cutting Edge Curriculum", description: "Latest curriculum developed by experts" },
      { title: "Campus Network", description: "Exposure to diverse peers and industry mentors" },
      { title: "Exposure to Industry", description: "Extensive internships for hands-on experience" },
      { title: "Capstone Projects", description: "Applying theoretical knowledge in practice" },
      { title: "Industry Adoption", description: "Employable opportunities through industry adoption" },
      { title: "Simulation Exercises", description: "Holistic learning beyond curriculum" },
      { title: "Incubation Support", description: "Startup incubation support system" },
      { title: "JGiet Status", description: "Lifelong learning advantage" }
    ],
    category: "management"
  },
  {
    slug: "bcom",
    title: "B.Com (Hons)",
    subtitle: "Bachelor of Commerce",
    school: "JG University's School of Commerce",
    duration: "B.Com - 3 Years | B.Com (Hons) - 4 Years",
    eligibility: "Qualified Class 12 in Commerce",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Com(Hons) programme offers comprehensive knowledge in commerce, accounting, finance, and taxation. The curriculum is designed to provide students with a strong foundation in business and financial principles, preparing them for careers in accounting, banking, finance, and entrepreneurship.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Programme designed as per National Education Policy 2020",
      "Comprehensive commerce curriculum",
      "Experiential learning through internships",
      "Focus on accounting and financial skills",
      "Industry-relevant projects"
    ],
    objectives: [
      "To provide comprehensive commerce education",
      "To develop accounting and financial analysis skills",
      "To prepare for careers in commerce and finance"
    ],
    outcomes: [
      "Strong foundation in commerce principles",
      "Accounting and financial management skills",
      "Career readiness in commerce and finance"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Experienced commerce professors" },
      { title: "Industry Connect", description: "Partnerships with financial institutions" },
      { title: "Placement Support", description: "Dedicated career services" }
    ],
    category: "commerce"
  },
  {
    slug: "bcom-hons-acca",
    title: "B.Com (Hons) with ACCA",
    subtitle: "Bachelor of Commerce with ACCA",
    school: "JG University's School of Commerce",
    duration: "3-4 Years",
    eligibility: "Qualified Class 12 in Commerce",
    commencement: "2024-25 Academic Year",
    description: "JG University's B.Com(Hons) with ACCA is an integrated programme combining the B.Com curriculum with ACCA certification. Students gain dual benefits of a degree and professional accounting qualification, opening doors to global accounting careers.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Integrated B.Com + ACCA programme",
      "Global accounting certification pathway",
      "Industry-recognized curriculum",
      "International career opportunities"
    ],
    objectives: [
      "To provide integrated commerce and ACCA education",
      "To prepare for global accounting careers",
      "To develop professional accounting skills"
    ],
    outcomes: [
      "B.Com degree with ACCA qualifications",
      "Global accounting career readiness",
      "Professional accounting proficiency"
    ],
    advantages: [
      { title: "Dual Qualification", description: "Degree + ACCA certification" },
      { title: "Global Recognition", description: "Internationally recognized qualification" },
      { title: "Expert Faculty", description: "ACCA-qualified instructors" }
    ],
    category: "commerce"
  },
  {
    slug: "mcom",
    title: "M.Com",
    subtitle: "Master of Commerce",
    school: "JG University's School of Commerce",
    duration: "2 Years",
    eligibility: "Bachelor's degree in Commerce",
    commencement: "2024-25 Academic Year",
    description: "JG University's M.Com programme provides advanced knowledge in commerce, accounting, finance, and taxation. The curriculum is designed to develop analytical and research skills, preparing students for careers in academia, research, finance, and corporate sectors.",
    fee: "Rs 30,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree in Commerce"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Advanced commerce curriculum",
      "Research-oriented approach",
      "Industry exposure and internships",
      "Expert faculty guidance"
    ],
    objectives: [
      "To provide advanced commerce knowledge",
      "To develop research and analytical skills",
      "To prepare for careers in commerce and academia"
    ],
    outcomes: [
      "Advanced understanding of commerce principles",
      "Research and analytical proficiency",
      "Career readiness in commerce and academia"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Doctoral-level professors" },
      { title: "Research Focus", description: "Strong research orientation" },
      { title: "Career Support", description: "Placement assistance" }
    ],
    category: "commerce"
  },
  {
    slug: "bba-hons-itrade-finance",
    title: "BBA (Hons) International Trade & Finance",
    subtitle: "BBA in International Trade & Finance",
    school: "JG University's School of Management",
    duration: "3-4 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's BBA(Hons) in International Trade & Finance is a specialized programme focusing on global trade, international finance, export-import management, and cross-border business operations.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "International trade specialization",
      "Global finance exposure",
      "Industry-aligned curriculum",
      "Export-import management focus"
    ],
    objectives: [
      "To provide specialized knowledge in international trade and finance",
      "To develop global business management skills",
      "To prepare for careers in international business"
    ],
    outcomes: [
      "Understanding of global trade dynamics",
      "International finance management skills",
      "Career readiness in global business"
    ],
    advantages: [
      { title: "Expert Faculty", description: "International business specialists" },
      { title: "Global Exposure", description: "International trade insights" },
      { title: "Industry Connect", description: "Partnerships with trade organizations" }
    ],
    category: "management"
  },
  {
    slug: "mba-international-trade-finance",
    title: "MBA International Trade & Finance",
    subtitle: "MBA in International Trade & Finance",
    school: "JG University's School of Management",
    duration: "2 Years",
    eligibility: "Bachelor's degree in any field",
    commencement: "2024-25 Academic Year",
    description: "JG University's MBA in International Trade & Finance is a specialized programme covering global trade, international finance, foreign exchange, and cross-border investment strategies.",
    fee: "Rs 42,525/- per semester (as per FRC)",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree with at least 50% marks"
    ],
    openCategory: "50%",
    reservedCategory: "45%",
    highlights: [
      "International trade and finance specialization",
      "Global business strategy focus",
      "Industry exposure and internships",
      "Expert faculty guidance"
    ],
    objectives: [
      "To provide specialized international trade education",
      "To develop global finance management skills",
      "To prepare for international business careers"
    ],
    outcomes: [
      "Expertise in international trade and finance",
      "Global business management skills",
      "Career readiness in multinational corporations"
    ],
    advantages: [
      { title: "Specialized Curriculum", description: "International trade focus" },
      { title: "Global Perspective", description: "Cross-border business insights" },
      { title: "Industry Networks", description: "Connections with trade bodies" }
    ],
    category: "management"
  },
  {
    slug: "ibbamba",
    title: "Integrated BBA-MBA",
    subtitle: "Integrated BBA-MBA Programme",
    school: "JG University's School of Management",
    duration: "5 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's Integrated BBA-MBA programme offers a seamless pathway from undergraduate to postgraduate management education. Students save time and gain comprehensive management knowledge across 5 years.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Integrated 5-year management programme",
      "Seamless BBA to MBA pathway",
      "Comprehensive management curriculum",
      "Industry exposure throughout"
    ],
    objectives: [
      "To provide integrated management education",
      "To develop holistic business leadership skills",
      "To prepare for senior management careers"
    ],
    outcomes: [
      "Integrated management expertise",
      "Leadership and strategic thinking skills",
      "Career readiness for management roles"
    ],
    advantages: [
      { title: "Time Efficient", description: "Save one year versus separate degrees" },
      { title: "Comprehensive Learning", description: "Continuous management education" },
      { title: "Career Acceleration", description: "Faster path to senior roles" }
    ],
    category: "management"
  },
  {
    slug: "ibbambaaht",
    title: "Integrated BBA-MBA (AH&T)",
    subtitle: "Integrated BBA-MBA in Aviation, Hospitality & Travel",
    school: "JG University's School of Management",
    duration: "5 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's Integrated BBA-MBA in Aviation, Hospitality & Tourism is a specialized programme designed for careers in the aviation, hospitality, and travel industries.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Aviation, hospitality & travel specialization",
      "Integrated 5-year programme",
      "Industry partnerships",
      "Practical training and internships"
    ],
    objectives: [
      "To provide specialized aviation and hospitality education",
      "To develop industry-ready professionals",
      "To prepare for careers in aviation and hospitality"
    ],
    outcomes: [
      "Specialized knowledge in aviation and hospitality",
      "Industry-ready professional skills",
      "Career readiness in travel and tourism"
    ],
    advantages: [
      { title: "Industry Partnerships", description: "Ties with aviation and hospitality sectors" },
      { title: "Practical Training", description: "Hands-on industry experience" },
      { title: "Integrated Approach", description: "Comprehensive 5-year programme" }
    ],
    category: "management"
  },
  {
    slug: "imba",
    title: "Integrated MBA",
    subtitle: "Integrated MBA Programme",
    school: "JG University's School of Management",
    duration: "5 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's Integrated MBA is a 5-year programme combining undergraduate and postgraduate management education into a seamless learning experience.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Integrated undergraduate and postgraduate management education",
      "Comprehensive curriculum",
      "Industry internships",
      "Leadership development focus"
    ],
    objectives: [
      "To provide comprehensive management education",
      "To develop strategic leadership skills",
      "To prepare for corporate management careers"
    ],
    outcomes: [
      "Comprehensive management knowledge",
      "Leadership and strategic abilities",
      "Career readiness for management"
    ],
    advantages: [
      { title: "Seamless Education", description: "Integrated UG-PG programme" },
      { title: "Time Savings", description: "Efficient 5-year pathway" },
      { title: "Industry Focus", description: "Practical management exposure" }
    ],
    category: "management"
  },
  {
    slug: "mca",
    title: "MCA",
    subtitle: "Master of Computer Applications",
    school: "JG University's School of Computing",
    duration: "2 Years",
    eligibility: "Bachelor's degree with Mathematics",
    commencement: "2024-25 Academic Year",
    description: "JG University's MCA programme provides advanced education in computer applications, covering software development, system analysis, database management, and emerging technologies.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree with Mathematics at 10+2 or graduation level"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Advanced computer applications curriculum",
      "Industry-aligned projects",
      "Expert faculty guidance",
      "Placement assistance"
    ],
    objectives: [
      "To provide advanced computing education",
      "To develop software development expertise",
      "To prepare for IT industry careers"
    ],
    outcomes: [
      "Advanced computing and programming skills",
      "Software development proficiency",
      "Career readiness in IT industry"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Experienced computing professors" },
      { title: "Modern Labs", description: "State-of-the-art computing facilities" },
      { title: "Placement Support", description: "Dedicated career services" }
    ],
    category: "computing"
  },
  {
    slug: "imca",
    title: "Integrated MCA",
    subtitle: "Integrated Master of Computer Applications",
    school: "JG University's School of Computing",
    duration: "5 Years",
    eligibility: "Qualified Class 12 in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's Integrated MCA is a 5-year programme combining BCA and MCA curricula for a comprehensive computer applications education.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Integrated BCA-MCA curriculum",
      "Comprehensive computing education",
      "Industry projects",
      "Research exposure"
    ],
    objectives: [
      "To provide integrated computing education",
      "To develop advanced programming skills",
      "To prepare for senior IT roles"
    ],
    outcomes: [
      "Comprehensive computing knowledge",
      "Advanced programming expertise",
      "Career readiness for IT leadership"
    ],
    advantages: [
      { title: "Time Efficient", description: "Integrated 5-year programme" },
      { title: "Deep Learning", description: "Thorough computing education" },
      { title: "Career Growth", description: "Faster path to senior roles" }
    ],
    category: "computing"
  },
  {
    slug: "imsc-it",
    title: "Integrated MSc IT",
    subtitle: "Integrated Master of Science in Information Technology",
    school: "JG University's School of Computing",
    duration: "5 Years",
    eligibility: "Qualified Class 12 in Science/Commerce",
    commencement: "2024-25 Academic Year",
    description: "JG University's Integrated MSc IT is a 5-year programme providing comprehensive education in information technology, combining BSc and MSc curricula.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) or equivalent from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Integrated BSc-MSc IT curriculum",
      "Comprehensive IT education",
      "Practical projects and labs",
      "Research opportunities"
    ],
    objectives: [
      "To provide integrated IT education",
      "To develop advanced IT skills",
      "To prepare for IT research and industry careers"
    ],
    outcomes: [
      "Comprehensive IT knowledge",
      "Advanced technical skills",
      "Career readiness in IT"
    ],
    advantages: [
      { title: "Integrated Programme", description: "Seamless BSc-MSc pathway" },
      { title: "Modern Curriculum", description: "Industry-aligned content" },
      { title: "Research Focus", description: "Strong research orientation" }
    ],
    category: "computing"
  },
  {
    slug: "bsc-hons-imsc-forensic-science",
    title: "B.Sc (Hons) - Forensic Science",
    subtitle: "Integrated MSc in Forensic Science",
    school: "JG University's School of Science",
    duration: "4-5 Years",
    eligibility: "Qualified Class 12 with Science",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme in Forensic Science provides comprehensive knowledge in forensic investigation, criminalistics, DNA analysis, and crime scene management.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) with Science from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive forensic science curriculum",
      "Hands-on lab training",
      "Crime scene investigation exposure",
      "Expert faculty guidance"
    ],
    objectives: [
      "To provide thorough forensic science education",
      "To develop investigative skills",
      "To prepare for forensic science careers"
    ],
    outcomes: [
      "Forensic investigation proficiency",
      "Laboratory analysis skills",
      "Career readiness in forensic science"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Forensic science specialists" },
      { title: "Modern Labs", description: "Forensic investigation facilities" },
      { title: "Industry Connect", description: "Ties with investigative agencies" }
    ],
    category: "science"
  },
  {
    slug: "bsc-hons-imsc-cyber-digital-forensic",
    title: "B.Sc (Hons) - Cyber & Digital Forensic",
    subtitle: "Integrated MSc in Cyber & Digital Forensics",
    school: "JG University's School of Science",
    duration: "4-5 Years",
    eligibility: "Qualified Class 12 with Science",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme in Cyber & Digital Forensics covers cybersecurity, digital investigation, network forensics, and ethical hacking.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) with Science from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Cyber forensics specialization",
      "Hands-on lab training",
      "Industry-aligned curriculum",
      "Expert faculty"
    ],
    objectives: [
      "To provide cyber forensics education",
      "To develop digital investigation skills",
      "To prepare for cybersecurity careers"
    ],
    outcomes: [
      "Digital forensics proficiency",
      "Cybersecurity skills",
      "Career readiness in cyber forensics"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Cybersecurity professionals" },
      { title: "Advanced Labs", description: "Cyber forensics labs" },
      { title: "Industry Partnerships", description: "Ties with cybersecurity firms" }
    ],
    category: "science"
  },
  {
    slug: "bsc-hons-imsc-clinical-embryology",
    title: "B.Sc (Hons) - Clinical Embryology",
    subtitle: "Integrated MSc in Clinical Embryology",
    school: "JG University's School of Science",
    duration: "4-5 Years",
    eligibility: "Qualified Class 12 with Science (Biology)",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme in Clinical Embryology provides specialized knowledge in human reproduction, IVF techniques, and embryology laboratory practices.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) with Biology from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Clinical embryology specialization",
      "IVF lab training",
      "Clinical exposure",
      "Expert faculty guidance"
    ],
    objectives: [
      "To provide clinical embryology education",
      "To develop IVF and ART skills",
      "To prepare for clinical embryology careers"
    ],
    outcomes: [
      "Clinical embryology expertise",
      "IVF laboratory proficiency",
      "Career readiness in fertility clinics"
    ],
    advantages: [
      { title: "Specialized Training", description: "Clinical embryology focus" },
      { title: "Modern Labs", description: "IVF and ART facilities" },
      { title: "Clinical Exposure", description: "Hospital partnerships" }
    ],
    category: "science"
  },
  {
    slug: "bsc-hons-imsc-food-nutrition-lifestyle",
    title: "B.Sc (Hons) - Food Nutrition & Lifestyle",
    subtitle: "Integrated MSc in Food, Nutrition & Lifestyle",
    school: "JG University's School of Science",
    duration: "4-5 Years",
    eligibility: "Qualified Class 12 with Science",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme in Food, Nutrition & Lifestyle covers nutritional science, dietetics, food technology, and lifestyle management.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) with Science from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Nutrition and dietetics specialization",
      "Food technology exposure",
      "Practical training",
      "Health and wellness focus"
    ],
    objectives: [
      "To provide nutrition science education",
      "To develop dietary planning skills",
      "To prepare for nutrition careers"
    ],
    outcomes: [
      "Nutritional science expertise",
      "Dietary planning proficiency",
      "Career readiness in nutrition"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Nutrition specialists" },
      { title: "Practical Training", description: "Diet planning and analysis" },
      { title: "Health Focus", description: "Wellness and lifestyle management" }
    ],
    category: "science"
  },
  {
    slug: "bsc-hons-imsc-mathematics-computing",
    title: "B.Sc (Hons) - Mathematics & Computing",
    subtitle: "Integrated MSc in Mathematics & Computing",
    school: "JG University's School of Science",
    duration: "4-5 Years",
    eligibility: "Qualified Class 12 with Science/Mathematics",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme in Mathematics & Computing combines advanced mathematics with computational methods, data analysis, and mathematical modeling.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) with Mathematics from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Mathematics and computing integration",
      "Data analysis and modeling",
      "Computational methods focus",
      "Research opportunities"
    ],
    objectives: [
      "To provide mathematics and computing education",
      "To develop analytical and computational skills",
      "To prepare for analytics and research careers"
    ],
    outcomes: [
      "Advanced mathematical modeling skills",
      "Computational proficiency",
      "Career readiness in analytics"
    ],
    advantages: [
      { title: "Interdisciplinary Approach", description: "Math + computing blend" },
      { title: "Analytical Focus", description: "Strong analytical foundations" },
      { title: "Research Opportunities", description: "Pure and applied research" }
    ],
    category: "science"
  },
  {
    slug: "bsc-hons-imsc-quantum-computing",
    title: "B.Sc (Hons) - Quantum Computing",
    subtitle: "Integrated MSc in Quantum Computing",
    school: "JG University's School of Science",
    duration: "4-5 Years",
    eligibility: "Qualified Class 12 with Science/Mathematics",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme in Quantum Computing covers quantum mechanics, quantum algorithms, quantum information theory, and quantum programming.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The students seeking admission shall have passed the HSC examination (10+2) with Mathematics from a recognized board"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Quantum computing specialization",
      "Quantum programming exposure",
      "Cutting-edge curriculum",
      "Research opportunities"
    ],
    objectives: [
      "To provide quantum computing education",
      "To develop quantum algorithm skills",
      "To prepare for quantum technology careers"
    ],
    outcomes: [
      "Quantum computing knowledge",
      "Quantum programming proficiency",
      "Career readiness in quantum tech"
    ],
    advantages: [
      { title: "Emerging Field", description: "Future-focused curriculum" },
      { title: "Expert Faculty", description: "Quantum computing researchers" },
      { title: "Research Focus", description: "Cutting-edge quantum research" }
    ],
    category: "science"
  },
  {
    slug: "msc-forensic",
    title: "MSc Forensic Science",
    subtitle: "Master of Science in Forensic Science",
    school: "JG University's School of Science",
    duration: "2 Years",
    eligibility: "Bachelor's degree in Science",
    commencement: "2024-25 Academic Year",
    description: "JG University's MSc Forensic Science provides advanced education in forensic investigation, criminalistics, DNA analysis, and forensic laboratory management.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree in Science"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Advanced forensic science education",
      "Hands-on lab training",
      "Research opportunities",
      "Expert faculty guidance"
    ],
    objectives: [
      "To provide advanced forensic science education",
      "To develop research and investigation skills",
      "To prepare for senior forensic roles"
    ],
    outcomes: [
      "Advanced forensic science expertise",
      "Research proficiency",
      "Career readiness in forensic leadership"
    ],
    advantages: [
      { title: "Advanced Curriculum", description: "In-depth forensic education" },
      { title: "Modern Labs", description: "Advanced forensic facilities" },
      { title: "Research Focus", description: "Strong research orientation" }
    ],
    category: "science"
  },
  {
    slug: "msc-clinic",
    title: "MSc Clinical Embryology",
    subtitle: "Master of Science in Clinical Embryology",
    school: "JG University's School of Science",
    duration: "2 Years",
    eligibility: "Bachelor's degree in Life Sciences",
    commencement: "2024-25 Academic Year",
    description: "JG University's MSc Clinical Embryology provides advanced training in assisted reproductive technologies (ART), IVF, and clinical embryology laboratory management.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree in Life Sciences or related field"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Advanced clinical embryology training",
      "IVF and ART lab exposure",
      "Clinical research opportunities",
      "Hospital partnerships"
    ],
    objectives: [
      "To provide advanced embryology education",
      "To develop ART laboratory skills",
      "To prepare for clinical embryology leadership"
    ],
    outcomes: [
      "Advanced embryology expertise",
      "ART laboratory proficiency",
      "Career readiness in fertility medicine"
    ],
    advantages: [
      { title: "Specialized Training", description: "Advanced clinical embryology" },
      { title: "Clinical Exposure", description: "Hospital and clinic partnerships" },
      { title: "Research Opportunities", description: "Reproductive research" }
    ],
    category: "science"
  },
  {
    slug: "msc-cyber",
    title: "MSc Cyber Security",
    subtitle: "Master of Science in Cyber Security",
    school: "JG University's School of Computing",
    duration: "2 Years",
    eligibility: "Bachelor's degree in IT/Computer Science",
    commencement: "2024-25 Academic Year",
    description: "JG University's MSc Cyber Security provides advanced education in cybersecurity, network security, ethical hacking, digital forensics, and security management.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree in IT, Computer Science, or related field"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Advanced cybersecurity education",
      "Hands-on security labs",
      "Industry certifications preparation",
      "Expert faculty"
    ],
    objectives: [
      "To provide advanced cybersecurity education",
      "To develop security management skills",
      "To prepare for cybersecurity leadership"
    ],
    outcomes: [
      "Advanced cybersecurity expertise",
      "Security management proficiency",
      "Career readiness in cybersecurity"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Cybersecurity professionals" },
      { title: "Security Labs", description: "Advanced security infrastructure" },
      { title: "Certification Pathways", description: "Industry certification preparation" }
    ],
    category: "computing"
  },
  {
    slug: "llb",
    title: "LLB",
    subtitle: "Bachelor of Laws",
    school: "JG University's School of Law",
    duration: "3 Years",
    eligibility: "Bachelor's degree in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's LLB programme provides comprehensive legal education covering constitutional law, criminal law, corporate law, and legal practice.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree in any discipline"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive legal education",
      "Moot court exposure",
      "Industry internships",
      "Expert faculty"
    ],
    objectives: [
      "To provide comprehensive legal education",
      "To develop legal practice skills",
      "To prepare for legal careers"
    ],
    outcomes: [
      "Legal knowledge and practice skills",
      "Courtroom and advocacy proficiency",
      "Career readiness in legal profession"
    ],
    advantages: [
      { title: "Expert Faculty", description: "Legal professionals and scholars" },
      { title: "Moot Court", description: "Practical legal training" },
      { title: "Internships", description: "Legal firm exposure" }
    ],
    category: "law"
  },
  {
    slug: "mahtm-aviation-hospitality-travel-management",
    title: "MAHTM - Aviation, Hospitality & Travel Management",
    subtitle: "Master of Arts in Aviation, Hospitality & Travel Management",
    school: "JG University's School of Management",
    duration: "2 Years",
    eligibility: "Bachelor's degree in any discipline",
    commencement: "2024-25 Academic Year",
    description: "JG University's MAHTM programme provides specialized education in aviation, hospitality, and travel management for careers in the tourism and hospitality industry.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "The candidate must hold a Bachelor's Degree in any discipline"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Aviation management specialization",
      "Hospitality industry exposure",
      "Travel and tourism focus",
      "Industry partnerships"
    ],
    objectives: [
      "To provide aviation and hospitality management education",
      "To develop industry-ready professionals",
      "To prepare for travel industry careers"
    ],
    outcomes: [
      "Aviation and hospitality management skills",
      "Travel industry expertise",
      "Career readiness in hospitality"
    ],
    advantages: [
      { title: "Industry Partnerships", description: "Aviation and hospitality ties" },
      { title: "Practical Training", description: "Hands-on industry experience" },
      { title: "Career Support", description: "Placement in hospitality sector" }
    ],
    category: "aviation"
  },
  {
    slug: "blockchain",
    title: "Blockchain Technology",
    subtitle: "Certification in Blockchain Technology",
    school: "JG University's School of Computing",
    duration: "6 Months - 1 Year",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Blockchain Technology programme covers distributed ledger technology, smart contracts, cryptocurrency, and blockchain application development.",
    fee: "Rs 25,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Blockchain technology focus",
      "Smart contract development",
      "Cryptocurrency fundamentals",
      "Practical projects"
    ],
    objectives: [
      "To provide blockchain technology education",
      "To develop DApp development skills",
      "To prepare for blockchain careers"
    ],
    outcomes: [
      "Blockchain development proficiency",
      "Smart contract programming skills",
      "Career readiness in blockchain"
    ],
    advantages: [
      { title: "Emerging Tech", description: "Cutting-edge blockchain curriculum" },
      { title: "Practical Focus", description: "Hands-on blockchain projects" },
      { title: "Industry Relevance", description: "High-demand skill set" }
    ],
    category: "computing"
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    subtitle: "Certification in Cyber Security",
    school: "JG University's School of Computing",
    duration: "6 Months - 1 Year",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Cyber Security programme covers network security, ethical hacking, penetration testing, and security operations.",
    fee: "Rs 25,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive cyber security training",
      "Ethical hacking exposure",
      "Hands-on labs",
      "Industry certifications"
    ],
    objectives: [
      "To provide cyber security education",
      "To develop security testing skills",
      "To prepare for security careers"
    ],
    outcomes: [
      "Cyber security proficiency",
      "Ethical hacking skills",
      "Career readiness in security"
    ],
    advantages: [
      { title: "Practical Training", description: "Real-world security scenarios" },
      { title: "Certification Prep", description: "Industry certification pathways" },
      { title: "Expert Faculty", description: "Security professionals" }
    ],
    category: "computing"
  },
  {
    slug: "data-science-ai-ml-deep-learning",
    title: "Data Science, AI, ML & Deep Learning",
    subtitle: "Certification in Data Science, AI, ML & Deep Learning",
    school: "JG University's School of Computing",
    duration: "6 Months - 1 Year",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's programme covers data science, artificial intelligence, machine learning, and deep learning with practical hands-on training.",
    fee: "Rs 30,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive AI/ML training",
      "Deep learning focus",
      "Practical projects",
      "Industry tools and frameworks"
    ],
    objectives: [
      "To provide comprehensive AI/ML education",
      "To develop data science skills",
      "To prepare for AI careers"
    ],
    outcomes: [
      "AI/ML model development skills",
      "Data analysis proficiency",
      "Career readiness in data science"
    ],
    advantages: [
      { title: "Comprehensive Curriculum", description: "End-to-end AI/ML training" },
      { title: "Hands-on Projects", description: "Real-world data science projects" },
      { title: "Industry Tools", description: "TensorFlow, PyTorch, and more" }
    ],
    category: "computing"
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Certification in Digital Marketing",
    school: "JG University's School of Management",
    duration: "6 Months",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Digital Marketing programme covers SEO, SEM, social media marketing, content marketing, analytics, and digital strategy.",
    fee: "Rs 25,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Comprehensive digital marketing training",
      "SEO and SEM focus",
      "Social media strategy",
      "Analytics and reporting"
    ],
    objectives: [
      "To provide digital marketing education",
      "To develop online marketing skills",
      "To prepare for digital marketing careers"
    ],
    outcomes: [
      "Digital marketing proficiency",
      "SEO/SEM expertise",
      "Career readiness in digital marketing"
    ],
    advantages: [
      { title: "Practical Training", description: "Live campaign experience" },
      { title: "Industry Tools", description: "Google Analytics, Ads, etc." },
      { title: "Expert Faculty", description: "Digital marketing professionals" }
    ],
    category: "management"
  },
  {
    slug: "full-stack-architect",
    title: "Full Stack Architect",
    subtitle: "Certification in Full Stack Development",
    school: "JG University's School of Computing",
    duration: "6 Months - 1 Year",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Full Stack Architect programme covers frontend, backend, database, and cloud technologies for building complete web applications.",
    fee: "Rs 30,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Full stack development training",
      "Frontend and backend technologies",
      "Cloud deployment",
      "Real-world projects"
    ],
    objectives: [
      "To provide full stack development education",
      "To build complete web application skills",
      "To prepare for full stack developer careers"
    ],
    outcomes: [
      "Full stack development proficiency",
      "End-to-end application building skills",
      "Career readiness as full stack developer"
    ],
    advantages: [
      { title: "Comprehensive Training", description: "Frontend to backend" },
      { title: "Modern Stack", description: "React, Node.js, and cloud" },
      { title: "Project-based", description: "Portfolio-building projects" }
    ],
    category: "computing"
  },
  {
    slug: "azure-devops",
    title: "Azure DevOps",
    subtitle: "Certification in Azure DevOps",
    school: "JG University's School of Computing",
    duration: "6 Months",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Azure DevOps programme covers CI/CD pipelines, infrastructure as code, containerization, and cloud deployment with Microsoft Azure.",
    fee: "Rs 25,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Azure DevOps training",
      "CI/CD pipeline implementation",
      "Infrastructure as code",
      "Cloud deployment skills"
    ],
    objectives: [
      "To provide Azure DevOps education",
      "To develop CI/CD skills",
      "To prepare for DevOps careers"
    ],
    outcomes: [
      "DevOps pipeline proficiency",
      "Azure cloud skills",
      "Career readiness in DevOps"
    ],
    advantages: [
      { title: "Cloud Focus", description: "Microsoft Azure platform" },
      { title: "Practical Training", description: "Real DevOps scenarios" },
      { title: "Industry Certification", description: "Azure certification pathway" }
    ],
    category: "computing"
  },
  {
    slug: "industrial-internet-of-things",
    title: "Industrial Internet of Things (IIoT)",
    subtitle: "Certification in Industrial IoT",
    school: "JG University's School of Engineering",
    duration: "6 Months - 1 Year",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's IIoT programme covers industrial sensors, connectivity, data analytics, and automation in industrial environments.",
    fee: "Rs 30,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Industrial IoT training",
      "Sensor and connectivity focus",
      "Industrial automation",
      "Data analytics"
    ],
    objectives: [
      "To provide IIoT education",
      "To develop industrial automation skills",
      "To prepare for Industry 4.0 careers"
    ],
    outcomes: [
      "IIoT implementation skills",
      "Industrial automation proficiency",
      "Career readiness in Industry 4.0"
    ],
    advantages: [
      { title: "Industry 4.0 Focus", description: "Future of manufacturing" },
      { title: "Practical Training", description: "Industrial sensor labs" },
      { title: "Expert Faculty", description: "IoT professionals" }
    ],
    category: "engineering"
  },
  {
    slug: "mobile-applications",
    title: "Mobile Applications Development",
    subtitle: "Certification in Mobile App Development",
    school: "JG University's School of Computing",
    duration: "6 Months",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Mobile Applications programme covers Android, iOS, and cross-platform mobile app development using modern frameworks.",
    fee: "Rs 25,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Mobile app development training",
      "Android and iOS development",
      "Cross-platform frameworks",
      "App deployment and publishing"
    ],
    objectives: [
      "To provide mobile development education",
      "To build cross-platform app skills",
      "To prepare for mobile developer careers"
    ],
    outcomes: [
      "Mobile app development proficiency",
      "Cross-platform development skills",
      "Career readiness as mobile developer"
    ],
    advantages: [
      { title: "Dual Platform", description: "Android and iOS training" },
      { title: "Modern Frameworks", description: "React Native, Flutter" },
      { title: "Project Portfolio", description: "Build real apps" }
    ],
    category: "computing"
  },
  {
    slug: "metaverse",
    title: "Metaverse",
    subtitle: "Certification in Metaverse Technologies",
    school: "JG University's School of Computing",
    duration: "6 Months - 1 Year",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's Metaverse programme covers virtual reality, augmented reality, 3D modeling, blockchain integration, and metaverse platform development.",
    fee: "Rs 35,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "Metaverse technology training",
      "VR/AR development",
      "3D modeling and design",
      "Blockchain integration"
    ],
    objectives: [
      "To provide metaverse technology education",
      "To develop VR/AR development skills",
      "To prepare for metaverse careers"
    ],
    outcomes: [
      "VR/AR development skills",
      "3D modeling proficiency",
      "Career readiness in metaverse"
    ],
    advantages: [
      { title: "Emerging Technology", description: "Future of digital interaction" },
      { title: "Comprehensive Training", description: "VR, AR, 3D, blockchain" },
      { title: "Industry Partnerships", description: "Metaverse platform collaboration" }
    ],
    category: "computing"
  },
  {
    slug: "robotic-process-automation",
    title: "Robotic Process Automation (RPA)",
    subtitle: "Certification in Robotic Process Automation",
    school: "JG University's School of Computing",
    duration: "6 Months",
    eligibility: "Bachelor's degree or equivalent",
    commencement: "2024-25 Academic Year",
    description: "JG University's RPA programme covers automation tools, process analysis, bot development, and enterprise RPA implementation.",
    fee: "Rs 25,000/- per semester",
    eligibilityDetails: [
      "Bachelor's degree or equivalent qualification"
    ],
    openCategory: "45%",
    reservedCategory: "40%",
    highlights: [
      "RPA tools and platforms training",
      "Process automation design",
      "Bot development and deployment",
      "Enterprise RPA implementation"
    ],
    objectives: [
      "To provide RPA education",
      "To develop automation skills",
      "To prepare for RPA developer careers"
    ],
    outcomes: [
      "RPA development proficiency",
      "Process automation skills",
      "Career readiness in RPA"
    ],
    advantages: [
      { title: "Practical Training", description: "Real automation projects" },
      { title: "Industry Tools", description: "UiPath, Automation Anywhere" },
      { title: "High Demand", description: "Growing RPA job market" }
    ],
    category: "computing"
  },
  {
    slug: "doctoral-programmes",
    title: "Doctoral Programmes (PhD)",
    subtitle: "Doctor of Philosophy",
    school: "School of Research & Innovation",
    duration: "Minimum 3 Years - Maximum 5 Years",
    eligibility: "Master's degree with 55%",
    commencement: "2024-25 Academic Year",
    description: "School of Research & Innovation at JG University is a premier research institute offering Doctoral Programme to aspiring meritorious researchers in various disciplines. We aim to offer interdisciplinary exposure to researchers that will immensely help them in building a career in academia or in industry. The school offers excellent research support in Commerce, Management, Computing and interdisciplinary fields. A team of research mentors and supervisors comprising of experienced faculty and research experts shall closely guide and comprehensively support candidates in pursuit of their research.",
    fee: "Rs 40,000/- per semester",
    eligibilityDetails: [
      "Master's Degree examination in Arts/Commerce/Social Sciences/Humanities/Computing/Education with 55% or equivalent CGPA",
      "Bachelor's degree with Honors (10+2+4 pattern) with one-year Master's (two semesters) with 55% or equivalent CGPA",
      "SC, ST, EWS and PwD candidates will be given a relaxation of 5%",
      "Professional qualifications like CA/CS can also apply",
      "University will administer its own PhD entrance test followed by Group Discussion and Viva"
    ],
    openCategory: "55%",
    reservedCategory: "50%",
    highlights: [
      "Interdisciplinary research exposure",
      "Experienced research supervisors",
      "Financial assistance and stipends on merit basis",
      "Teaching training opportunities",
      "Conference participation opportunities",
      "Excellent academia and industry linkages"
    ],
    objectives: [
      "To foster high-quality research in various disciplines",
      "To develop research methodology skills",
      "To prepare scholars for academia and industry research"
    ],
    outcomes: [
      "Doctoral degree in chosen discipline",
      "Research publication and presentation skills",
      "Career readiness in academia and research"
    ],
    advantages: [
      { title: "Experienced Supervisors", description: "Guidance from expert faculty and researchers" },
      { title: "Financial Support", description: "Merit-based stipends and assistance" },
      { title: "Interdisciplinary Approach", description: "Cross-disciplinary research exposure" },
      { title: "Teaching Training", description: "Opportunities for teaching practice" }
    ],
    category: "doctoral"
  }
];

export const nonCoursePages = [
  {
    slug: "admission",
    title: "Admission Open",
    description: "Apply Now for 2026-27 Admissions at JG University"
  },
  {
    slug: "faculty",
    title: "Our Faculty Members",
    description: "Meet our distinguished faculty members at JG University"
  }
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find(course => course.slug === slug);
}

export function getCoursesByCategory(category: Course['category']): Course[] {
  return courses.filter(course => course.category === category);
}

export function getAllCategories(): { key: Course['category']; label: string }[] {
  return [
    { key: 'engineering', label: 'Engineering' },
    { key: 'management', label: 'Management' },
    { key: 'commerce', label: 'Commerce' },
    { key: 'computing', label: 'Computing & IT' },
    { key: 'science', label: 'Science' },
    { key: 'law', label: 'Law' },
    { key: 'aviation', label: 'Aviation & Hospitality' },
    { key: 'doctoral', label: 'Doctoral Programmes' },
    { key: 'other', label: 'Other' }
  ];
}
