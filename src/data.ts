import type { Job, Project, Site, SkillGroup } from "@/types";

export const site: Site = {
    name: "Gabriel de Ramos",
    role: "Senior Full-Stack Engineer",
    focus: "Laravel & PHP",
    linkedin: "https://www.linkedin.com/in/g-dramos",
    github: "https://github.com/gabrielderamos",
    resume: "/pdf/Gabriel-de-Ramos-Resume.pdf",
    resumeName: "Gabriel-de-Ramos-Resume.pdf",
};

export const projects: Project[] = [
    {
        id: "tests",
        stack: ["Laravel", "Pest / PHPUnit", "MySQL", "GitHub Actions"],
        bars: [
            { stage: "before", value: "30 min", pct: 100 },
            { stage: "after", value: "5 min", pct: 17 },
        ],
    },
    {
        id: "pipeline",
        stack: ["Laravel", "Horizon", "Python service", "AWS Fargate"],
        bars: [
            { stage: "before", value: "1 doc", pct: 10 },
            { stage: "after", value: "10 docs", pct: 100 },
        ],
    },
    {
        id: "feedback",
        stack: ["Livewire", "Alpine.js", "Mail / IMAP", "Queues"],
    },
    {
        id: "auth",
        stack: ["Laravel", "WebAuthn", "2FA", "Policies / Gates"],
    },
    {
        id: "reverb",
        stack: ["Laravel Reverb", "WebSockets", "Redis"],
    },
    {
        id: "monitor",
        stack: ["Laravel", "Webhooks", "REST APIs", "Scheduler"],
    },
];

export const jobs: Job[] = [
    { id: "devsquad", role: "Software Engineer", company: "DevSquad LLC" },
    {
        id: "clubeDoValor",
        role: "Full-Stack Web Developer Intern",
        company: "Clube do Valor",
    },
    { id: "zaffari", role: "Marketing", company: "Companhia Zaffari" },
];

export const skills: SkillGroup[] = [
    {
        id: "daily",
        pct: 100,
        items: [
            "PHP 8+",
            "Laravel",
            "Livewire",
            "Alpine.js",
            "Tailwind CSS",
            "JavaScript",
            "Vite",
            "MySQL / MariaDB",
            "Redis",
            "Horizon",
            "Reverb / Pusher",
            "REST & webhooks",
            "Pest",
            "Docker",
            "Linux",
            "GitHub Actions",
        ],
    },
    {
        id: "solid",
        pct: 66,
        items: ["TypeScript", "Vue.js", "React", "AWS", "YAML", "TOML"],
    },
    { id: "learning", pct: 33, items: ["Go", "Rust", "React Native"] },
];
