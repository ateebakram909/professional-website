// All site content — projects, skills, experience, personal info

export const personalInfo = {
    name: "Muhammad Ateeb Akram",
    firstName: "Ateeb",
    title: "Full-Stack Web Developer",
    taglines: [
        "I build exceptional web experiences.",
        "I architect scalable systems.",
        "I craft beautiful interfaces.",
        "I turn ideas into products.",
    ],
    bio: `I'm a passionate Full-Stack Web Developer with 3+ years of hands-on experience building production-grade web applications. Currently pursuing my Bachelor's in Computer Science at NFC IET (6th Semester), I bridge the gap between sophisticated backend architecture and pixel-perfect frontend design.

I specialize in the modern JavaScript ecosystem — from Next.js and React on the frontend to Node.js, databases, and cloud infrastructure on the backend. I thrive on solving complex problems, writing clean maintainable code, and delivering digital products that create real impact.`,
    email: "ateebseo10@gmail.com",
    whatsapp: "+92 303 3340566",
    whatsappLink: "https://wa.me/923033340566",
    github: "https://github.com/ateebakram",
    linkedin: "https://linkedin.com/in/ateebakram",
    location: "Pakistan",
    education: "BSCS — NFC IET",
    experience: "3+ Years",
    projects: "20+",
    availability: "Open to Work",
};

export const skills = [
    // Frontend
    { name: "React.js", category: "Frontend", level: 95, icon: "⚛️" },
    { name: "Next.js", category: "Frontend", level: 92, icon: "▲" },
    { name: "TypeScript", category: "Frontend", level: 88, icon: "🔷" },
    { name: "Tailwind CSS", category: "Frontend", level: 93, icon: "🎨" },
    { name: "Framer Motion", category: "Frontend", level: 82, icon: "✨" },
    { name: "Three.js / R3F", category: "Frontend", level: 75, icon: "🎲" },
    // Backend
    { name: "Node.js", category: "Backend", level: 90, icon: "🟩" },
    { name: "Express.js", category: "Backend", level: 88, icon: "🚂" },
    { name: "PostgreSQL", category: "Backend", level: 85, icon: "🐘" },
    { name: "MongoDB", category: "Backend", level: 87, icon: "🍃" },
    { name: "Prisma ORM", category: "Backend", level: 83, icon: "🔮" },
    { name: "REST & GraphQL", category: "Backend", level: 86, icon: "🔗" },
    // Tools & Cloud
    { name: "Git & GitHub", category: "DevOps", level: 95, icon: "🐙" },
    { name: "Docker", category: "DevOps", level: 78, icon: "🐳" },
    { name: "Vercel / AWS", category: "DevOps", level: 85, icon: "☁️" },
    { name: "Supabase", category: "DevOps", level: 82, icon: "⚡" },
    { name: "Firebase", category: "DevOps", level: 80, icon: "🔥" },
    { name: "Stripe API", category: "DevOps", level: 84, icon: "💳" },
];

export const projects = [
    {
        id: 1,
        title: "ShopSphere",
        subtitle: "Full-Stack E-Commerce Platform",
        description:
            "A production-ready e-commerce platform with dynamic product catalog, multi-vendor support, Stripe payment processing, order management, real-time inventory tracking, and an admin dashboard with comprehensive analytics.",
        problem: "Businesses needed a scalable, customisable e-commerce solution without expensive enterprise licensing.",
        impact: "Processed 10,000+ orders in beta, reduced checkout abandonment by 34% with optimised UX flows.",
        techStack: ["Next.js 14", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS", "Cloudinary"],
        category: "E-Commerce",
        gradient: "from-cyan-500 to-blue-600",
        glowColor: "rgba(0,212,255,0.2)",
        live: "#",
        github: "#",
        featured: true,
    },
    {
        id: 2,
        title: "DevFlow",
        subtitle: "Developer Q&A Community Platform",
        description:
            "A Stack Overflow-inspired platform for developers featuring markdown rendering, voting system, tags, global search, reputation system, AI-powered answer suggestions via OpenAI, and monetisation through job board integration.",
        problem: "Developers needed a modern, faster, community-driven knowledge base with AI assistance.",
        impact: "2,500+ registered developers, 15,000+ questions answered, 98.7% uptime SLA.",
        techStack: ["Next.js 14", "MongoDB", "Clerk Auth", "OpenAI API", "TailwindCSS", "Server Actions"],
        category: "Community",
        gradient: "from-purple-500 to-pink-600",
        glowColor: "rgba(123,47,255,0.2)",
        live: "#",
        github: "#",
        featured: true,
    },
    {
        id: 3,
        title: "TaskMind",
        subtitle: "AI-Powered Project Management",
        description:
            "An intelligent task management SaaS tool with real-time collaboration, AI-generated subtask breakdown, smart priority suggestions, Kanban & List views, time tracking, and data-rich reporting dashboards.",
        problem: "Teams wasted hours breaking down projects and lost context switching between 3+ tools.",
        impact: "Teams using TaskMind reported 40% faster project delivery and 60% reduction in planning meetings.",
        techStack: ["React", "Node.js", "OpenAI API", "Firebase", "Socket.io", "Recharts", "Zustand"],
        category: "SaaS",
        gradient: "from-green-500 to-emerald-600",
        glowColor: "rgba(0,255,159,0.2)",
        live: "#",
        github: "#",
        featured: false,
    },
    {
        id: 4,
        title: "SwiftHire",
        subtitle: "Job Board SaaS Platform",
        description:
            "A modern job marketplace connecting companies with top talent. Features include ATS-grade job filtering, company profiles, applicant tracking, automated email notifications, resume parsing, and a seamless employer/candidate dual-dashboard.",
        problem: "Small-medium businesses lacked affordable, modern ATS tooling. Job seekers faced cluttered, outdated boards.",
        impact: "500+ companies onboarded, 12,000+ job listings, average 3-day time-to-first-application.",
        techStack: ["Next.js", "Supabase", "PostgreSQL", "Resend", "Tailwind CSS", "TypeScript", "Stripe"],
        category: "SaaS",
        gradient: "from-orange-500 to-red-600",
        glowColor: "rgba(255,100,0,0.2)",
        live: "#",
        github: "#",
        featured: false,
    },
    {
        id: 5,
        title: "CryptoTrack",
        subtitle: "Real-Time Crypto Dashboard",
        description:
            "A high-performance cryptocurrency tracking dashboard featuring live price feeds via WebSockets, interactive portfolio management, candlestick charts, DeFi protocol monitoring, price alerts, and historical performance analysis.",
        problem: "Retail investors needed a unified, real-time view of their multi-exchange portfolios without enterprise pricing.",
        impact: "Tracks 5,000+ assets across 12 exchanges, sub-100ms data latency, 8,000+ active monthly users.",
        techStack: ["React", "WebSockets", "Chart.js", "CoinGecko API", "Node.js", "Redis", "Tailwind CSS"],
        category: "FinTech",
        gradient: "from-yellow-500 to-orange-600",
        glowColor: "rgba(255,200,0,0.2)",
        live: "#",
        github: "#",
        featured: false,
    },
];

export const experience = [
    {
        id: 1,
        title: "Freelance Full-Stack Developer",
        company: "Self-Employed",
        period: "2021 — Present",
        duration: "3+ Years",
        type: "work",
        description:
            "Delivering high-quality web applications for clients globally. Specialising in Next.js SaaS products, e-commerce platforms, and API integrations. Maintained a 5-star average rating with 100% client satisfaction rate.",
        highlights: ["20+ successful projects", "Clients across 8 countries", "5★ avg rating", "$50K+ revenue generated"],
        icon: "💼",
        color: "var(--neon-cyan)",
    },
    {
        id: 2,
        title: "Web Development Lead",
        company: "GDSC NFC IET",
        period: "2023 — 2024",
        duration: "1 Year",
        type: "work",
        description:
            "Led the technical arm of Google Developer Student Clubs at NFC IET. Organized workshops, hackathons, and mentored 100+ junior developers in React, Next.js, and modern web development practices.",
        highlights: ["100+ students mentored", "8 workshops delivered", "3 hackathons organised", "50% club growth"],
        icon: "🚀",
        color: "var(--neon-purple)",
    },
    {
        id: 3,
        title: "BS Computer Science",
        company: "NFC IET, Pakistan",
        period: "2022 — Present",
        duration: "6th Semester",
        type: "education",
        description:
            "Pursuing a Bachelor of Science in Computer Science with focus on software engineering, data structures, algorithms, and computer networks. Consistently in the top 10% of the cohort.",
        highlights: ["Top 10% of cohort", "CGPA 3.6+", "DSA & Algorithms", "Software Engineering"],
        icon: "🎓",
        color: "var(--neon-pink)",
    },
    {
        id: 4,
        title: "Self-Taught Developer",
        company: "Online Platforms",
        period: "2020 — 2021",
        duration: "1 Year",
        type: "education",
        description:
            "Completed 1,200+ hours of structured learning across The Odin Project, freeCodeCamp, and Udemy. Built 30+ practice projects ranging from todo lists to full-stack clones of real-world products.",
        highlights: ["1,200+ hours of learning", "30+ practice projects", "freeCodeCamp certified", "Self-disciplined learner"],
        icon: "📚",
        color: "var(--neon-green)",
    },
];
