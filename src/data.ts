import type { Job, Principle, Project, Site, SkillGroup } from "@/types";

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
        metric: "83% faster",
        metricLabel: "CI pipeline",
        title: "Parallel testing across isolated tenant databases",
        summary: "A 6,000+ test suite went from 30 minutes to 5.",
        problem:
            "A 6,000+ test suite on a multi-tenant platform took 30 minutes on every CI run.",
        solution:
            "Split the suite across parallel workers, each with its own isolated tenant databases, so tests never share state.",
        result: "Five minutes per run, on every push.",
        stack: ["Laravel", "Pest / PHPUnit", "MySQL", "GitHub Actions"],
        bars: [
            { label: "Before: 30 min", pct: 100 },
            { label: "After: 5 min", pct: 17, highlight: true },
        ],
    },
    {
        id: "pipeline",
        metric: "10x",
        metricLabel: "throughput",
        title: "Async document ingestion on AWS Fargate",
        summary:
            "Contract PDFs and FAR clauses: from 1 to 10 documents every 2 minutes.",
        problem:
            "Parsing contract PDFs and ingesting FAR clauses handled one document every 2 minutes.",
        solution:
            "Integrated Laravel with an asynchronous Python PDF-parsing service, scaled on AWS Fargate.",
        result: "Ten documents every 2 minutes.",
        stack: ["Laravel", "Horizon", "Python service", "AWS Fargate"],
        bars: [
            { label: "Before: 1 doc", pct: 10 },
            { label: "After: 10 docs", pct: 100, highlight: true },
        ],
    },
    {
        id: "feedback",
        metric: "1 less SaaS",
        metricLabel: "subscription cancelled",
        title: "In-app feedback loop with Kanban triage",
        summary:
            "Replaced a paid feedback service with features the client owns.",
        problem:
            "The client paid a third-party service to collect bug reports and feature requests from their customers.",
        solution:
            "An in-app report modal with logs and screenshots, a drag-and-drop Kanban board, automatic status emails and replies read from an IMAP mailbox.",
        result: "The client cancelled the external service and got a better workflow.",
        stack: ["Livewire", "Alpine.js", "Mail / IMAP", "Queues"],
    },
    {
        id: "auth",
        metric: "Passkeys + 2FA",
        metricLabel: "Policies and Gates",
        title: "Authentication for federal contractors",
        summary:
            "Two-factor auth, WebAuthn passkeys and granular authorization.",
        problem:
            "Federal contractors needed stronger sign-in and finer control over who can do what.",
        solution:
            "Added two-factor authentication and WebAuthn passkeys, and modeled permissions with granular Policies and Gates.",
        result: "Phishing-resistant sign-in and policy-based access control across the app.",
        stack: ["Laravel", "WebAuthn", "2FA", "Policies / Gates"],
    },
    {
        id: "reverb",
        metric: "Self-hosted",
        metricLabel: "real-time",
        title: "Pusher to Laravel Reverb",
        summary: "Real-time events moved in house, recurring cost removed.",
        problem:
            "Real-time events depended on a paid hosted WebSocket service.",
        solution: "Migrated broadcasting to self-hosted Laravel Reverb.",
        result: "Same real-time features, no third-party bill.",
        stack: ["Laravel Reverb", "WebSockets", "Redis"],
    },
    {
        id: "monitor",
        metric: "33 projects",
        metricLabel: "monitored",
        title: "Internal monitoring platform",
        summary: "Built in one month for ~100 staff.",
        problem:
            "The company had no single view of the health of its projects and the external services they rely on.",
        solution:
            "A dashboard tracking Horizon, Redis and queues per project, plus AWS, GitHub, Bitbucket, Twilio and Claude status, with instability and outage reports.",
        result: "One place to see what is broken, company-wide.",
        stack: ["Laravel", "Webhooks", "REST APIs", "Scheduler"],
    },
];

export const jobs: Job[] = [
    {
        role: "Software Engineer",
        org: "DevSquad LLC · U.S. software company, remote",
        period: "2022 – now",
        note: "Joined as Junior. Technical owner of a federal compliance SaaS since 2024, one of two engineers, working with a Tech Lead, QA and PM.",
    },
    {
        role: "Full-Stack Web Developer Intern",
        org: "Clube do Valor · Porto Alegre",
        period: "2021 – 2022",
        note: "Laravel, Livewire and JavaScript on investment platforms. First real codebase.",
    },
    {
        role: "Marketing",
        org: "Companhia Zaffari · retail",
        period: "2017 – 2021",
        note: "Taught myself VBA to automate signage printing: 2–3 hours down to 15–20 minutes. The reason I became a developer.",
    },
];

export const skills: SkillGroup[] = [
    {
        level: "Daily, deep",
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
        level: "Solid",
        pct: 66,
        items: ["TypeScript", "Vue.js", "React", "AWS", "YAML", "TOML"],
    },
    { level: "Learning", pct: 33, items: ["Go", "Rust", "React Native"] },
];

export const principles: Principle[] = [
    {
        title: "Spec first",
        text: "Most of a feature cycle goes into modeling the architecture and the edge cases. The code comes after, with AI assistance where it helps.",
    },
    {
        title: "Ownership",
        text: "From the first spec to production, including deploys, SSL, servers and the incident at 6 pm.",
    },
    {
        title: "Proof with a number",
        text: "Faster CI, higher throughput, one less subscription. I like work with a measurable result.",
    },
];
