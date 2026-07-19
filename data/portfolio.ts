export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  technologies?: string[];
  progression?: string[];
};

export type CaseStudy = {
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: string[];
  technologies: string[];
  diagram: "tenancy" | "workflow" | "async";
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export type Principle = {
  number: string;
  title: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const portfolio = {
  person: {
    name: "Michael Pruss",
    role: "Senior Software Engineer",
    company: "Shopify",
    location: "Ottawa, Canada",
    email: "michael.pruss1@gmail.com",
    intro:
      "Backend engineer and technical leader building dependable distributed systems, cloud-native platforms, and the teams that sustain them.",
    profile:
      "I specialize in turning complex operational problems into systems that are clear, resilient, and built to evolve. My work spans backend architecture, event-driven platforms, reliability, and technical leadership—always with an emphasis on measurable outcomes and calm operation at scale.",
  },
  navigation: [
    { label: "Profile", href: "#profile" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Expertise", href: "#expertise" },
  ],
  metrics: [
    {
      value: "1,000+",
      label: "Networks supported",
      detail: "Multi-tenant architecture designed for fleet-scale operations.",
    },
    {
      value: "100K+",
      label: "Devices managed",
      detail: "Reliable orchestration across a large distributed footprint.",
    },
    {
      value: "~95%",
      label: "Fewer errors",
      detail: "Automation replaced fragile manual configuration workflows.",
    },
    {
      value: "<5 min",
      label: "Configuration time",
      detail: "Reduced from hours through zero-touch provisioning.",
    },
  ] satisfies Metric[],
  experience: [
    {
      company: "Shopify",
      role: "Senior Software Engineer",
      period: "Jul 2026—Present",
      summary:
        "Working on bot detection at the edge, improving detection quality while reducing storage costs through edge processing at millions of requests per minute.",
      technologies: ["Ruby", "Rust", "GCP", "GKE", "Edge processing"],
    },
    {
      company: "Dell Technologies",
      role: "Principal Software Engineer",
      period: "Sep 2021—Jul 2026",
      summary:
        "Earned two promotions while leading architecture for cloud-native, multi-tenant platforms. Shaped technical strategy, delivered end-to-end systems, and mentored a team of six engineers.",
      progression: ["Software Engineer 2", "Senior Software Engineer", "Principal Software Engineer"],
      technologies: ["Go", "NATS", "PostgreSQL", "Kubernetes", "React", "TypeScript"],
    },
    {
      company: "Amdocs",
      role: "Software Engineer · Lead Developer",
      period: "2020—2021",
      summary:
        "Developed Java features for public ONAP components and led a hybrid-cloud initiative spanning Kubernetes deployments, customer collaboration, and regular technical demonstrations.",
      technologies: ["Java", "ONAP", "Kubernetes", "Google Cloud"],
    },
  ] satisfies Experience[],
  caseStudies: [
    {
      number: "01",
      eyebrow: "Platform architecture",
      title: "Designing control planes for fleet-scale complexity.",
      summary:
        "A multi-tenant platform that made a vast operational footprint manageable without sacrificing isolation, reliability, or clarity.",
      challenge:
        "Configuration had to remain dependable across more than 1,000 networks and 100,000 devices, with many operations progressing at once.",
      approach:
        "Architected cloud-native services around clear ownership boundaries, durable data, and message-driven coordination. The platform separated tenant concerns while keeping operational state observable and maintainable.",
      outcome:
        "A scalable foundation for provisioning and lifecycle operations across customer and internal environments.",
      metrics: ["1,000+ networks", "100K+ devices", "Multi-tenant by design"],
      technologies: ["Go", "NATS", "PostgreSQL", "Kubernetes"],
      diagram: "tenancy",
    },
    {
      number: "02",
      eyebrow: "Workflow automation",
      title: "Turning hours of configuration into minutes.",
      summary:
        "Zero-touch provisioning replaced repetitive manual work with a safer, faster, and repeatable path to network readiness.",
      challenge:
        "Manual configuration was slow and vulnerable to human error, creating friction for both delivery teams and operators.",
      approach:
        "Built automated configuration workflows around validated templates and end-to-end orchestration, connecting the interface, backend services, and device layer into one coherent flow.",
      outcome:
        "Configuration time fell from hours to under five minutes while errors dropped by approximately 95%.",
      metrics: ["Under 5 minutes", "~95% fewer errors", "Zero-touch workflow"],
      technologies: ["React", "TypeScript", "Go", "NETCONF"],
      diagram: "workflow",
    },
    {
      number: "03",
      eyebrow: "Distributed orchestration",
      title: "Safe concurrency for asynchronous systems.",
      summary:
        "A message-driven architecture enabled high-volume work to progress in parallel while protecting the system from race conditions.",
      challenge:
        "Thousands of device configurations needed to be prepared concurrently without allowing shared work to collide or overwhelm downstream systems.",
      approach:
        "Designed asynchronous services with explicit concurrency controls and clear operational boundaries. Alongside the architecture, led and mentored six engineers to spread domain context and delivery ownership.",
      outcome:
        "Faster network readiness, fewer tedious operations, and a team equipped to evolve the platform confidently.",
      metrics: ["Controlled concurrency", "6 engineers led", "Parallel preparation"],
      technologies: ["Go", "NATS", "Prometheus", "Kubernetes"],
      diagram: "async",
    },
  ] satisfies CaseStudy[],
  skillGroups: [
    {
      title: "Backend & systems",
      description: "Services and platforms designed around strong boundaries, predictable behaviour, and long-term operability.",
      skills: ["Go", "Ruby", "Rust", "Java", "Python", "C/C++", "Distributed systems", "System design"],
    },
    {
      title: "Data & messaging",
      description: "Durable state and asynchronous communication for systems that need to coordinate at scale.",
      skills: ["NATS", "Kafka", "PostgreSQL", "OpenSearch", "SQL", "NoSQL"],
    },
    {
      title: "Cloud & operations",
      description: "Cloud-native foundations built to be observable, portable, and dependable under real operating conditions.",
      skills: ["Kubernetes", "GKE", "Docker", "Helm", "AWS", "Azure", "GCP", "Edge processing"],
    },
    {
      title: "Product delivery",
      description: "Enough range across the stack to carry important systems from architecture through a thoughtful user experience.",
      skills: ["TypeScript", "JavaScript", "React", "Reliability", "High availability", "Technical leadership"],
    },
  ] satisfies SkillGroup[],
  principles: [
    {
      number: "I",
      title: "Make failure legible.",
      description: "A dependable system is not one that never fails. It is one that makes failure bounded, observable, and recoverable.",
    },
    {
      number: "II",
      title: "Design for operators.",
      description: "Architecture is incomplete until the people running it can understand its state and act with confidence.",
    },
    {
      number: "III",
      title: "Earn complexity.",
      description: "Use the simplest model that protects the system’s real constraints. Every abstraction should pay its own way.",
    },
    {
      number: "IV",
      title: "Scale the team, too.",
      description: "Strong technical leadership creates shared context, clear ownership, and more people able to make sound decisions.",
    },
  ] satisfies Principle[],
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/michael-pruss/" },
    { label: "GitHub", href: "https://github.com/michael197m" },
  ] satisfies SocialLink[],
  resume: {
    href: "/michael-pruss-resume.pdf",
    filename: "Michael-Pruss-Resume.pdf",
  },
} as const;
