const en = {
    code: "en",
    numberFormat: "en-US",

    nav: {
        work: "Work",
        experience: "Experience",
        about: "About",
        contact: "Contact",
        menu: "Menu",
        skip: "Skip to content",
    },

    theme: {
        legend: "Color theme",
        system: "System theme",
        light: "Light theme",
        dark: "Dark theme",
    },

    language: {
        label: "Language",
    },

    resume: {
        short: "Resume",
        download: "Download resume",
        full: "Download full resume",
    },

    home: {
        location: "Porto Alegre, Brazil (UTC-3). Open to fully remote roles.",
        intro: "I build and own multi-tenant B2B SaaS for U.S. companies: the architecture, the queues, the real-time bits and the deploy. Faster suites, faster pipelines, fewer subscriptions.",
        viewWork: "View work",
        selectedWork: "Selected work",
        allCases: "All case studies",
        stack: "What I work with",
    },

    race: {
        title: "Run a 6,000+ test suite",
        description:
            "Based on a real project: 30 minutes serially, 5 minutes in parallel across isolated tenant databases.",
        run: "Run suite",
        running: "Running",
        again: "Run again",
        serial: "Serial",
        parallel: "Parallel across tenant databases",
        tests: "tests",
        done: "Parallel finished in 05:00. Serial would take 30:00: 83% less waiting on every CI run.",
    },

    work: {
        title: "Work",
        intro: "Most of my production code is private and under NDA, so here it is as case studies, without client names. The engineering notes are on",
        problem: "Problem",
        solution: "What I built",
        result: "Result",
        technologies: "Technologies",
        before: "Before",
        after: "After",
        openSource: "Open source",
        coAuthor: "Co-author of",
        sdk: "a PHP SDK for Azure Storage with a Laravel filesystem driver, under the xray-labs organization I co-founded.",
    },

    projects: {
        tests: {
            metric: "83% faster",
            metricLabel: "CI pipeline",
            title: "Parallel testing across isolated tenant databases",
            summary: "A 6,000+ test suite went from 30 minutes to 5.",
            problem:
                "A 6,000+ test suite on a multi-tenant platform took 30 minutes on every CI run.",
            solution:
                "Split the suite across parallel workers, each with its own isolated tenant databases, so tests never share state.",
            result: "Five minutes per run, on every push.",
        },
        pipeline: {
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
        },
        feedback: {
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
        },
        auth: {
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
        },
        reverb: {
            metric: "Self-hosted",
            metricLabel: "real-time",
            title: "Pusher to Laravel Reverb",
            summary: "Real-time events moved in house, recurring cost removed.",
            problem:
                "Real-time events depended on a paid hosted WebSocket service.",
            solution: "Migrated broadcasting to self-hosted Laravel Reverb.",
            result: "Same real-time features, no third-party bill.",
        },
        monitor: {
            metric: "33 projects",
            metricLabel: "monitored",
            title: "Internal monitoring platform",
            summary: "Built in one month for ~100 staff.",
            problem:
                "The company had no single view of the health of its projects and the external services they rely on.",
            solution:
                "A dashboard tracking Horizon, Redis and queues per project, plus AWS, GitHub, Bitbucket, Twilio and Claude status, with instability and outage reports.",
            result: "One place to see what is broken, company-wide.",
        },
    },

    skills: {
        daily: "Daily, deep",
        solid: "Solid",
        learning: "Learning",
    },

    experience: {
        title: "Experience",
        intro: "The short version. The full story, with what I learned at each step, is on",
        degree: "Associate Degree in Systems Analysis and Development",
        degreeDetails:
            "FADERGS, Brazil · 2022 · Portuguese (native), English (full professional)",
        jobs: {
            devsquad: {
                org: "U.S. software company, remote",
                period: "2022 – now",
                note: "Joined as Junior. Technical owner of a federal compliance SaaS since 2024, one of two engineers, working with a Tech Lead, QA and PM.",
            },
            clubeDoValor: {
                org: "Porto Alegre",
                period: "2021 – 2022",
                note: "Laravel, Livewire and JavaScript on investment platforms. First real codebase.",
            },
            zaffari: {
                org: "retail",
                period: "2017 – 2021",
                note: "Taught myself VBA to automate signage printing: 2–3 hours down to 15–20 minutes. The reason I became a developer.",
            },
        },
    },

    about: {
        title: "About",
        paragraphs: [
            "I am a full-stack engineer from Porto Alegre, Brazil. I wrote my first automation in VBA while working in retail marketing, and never stopped.",
            "Today I own the technical side of a compliance platform for U.S. federal contractors, and I am learning Go and Rust on the side.",
        ],
        howIWork: "How I work",
        principles: [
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
        ],
        availability: "Availability",
        availabilityText:
            "Open to fully remote roles worldwide. Comfortable overlapping with U.S. hours from UTC-3.",
    },

    contact: {
        title: "Get in touch",
        intro: "Open to senior full-stack and Laravel roles. LinkedIn is the fastest way to reach me.",
        resume: "Resume (PDF)",
        download: "Download",
        newTab: "(opens in a new tab)",
    },

    footer: {
        terminalHint: "press ` anywhere",
        openTerminal: "Open terminal",
    },

    toast: {
        xrayOn: "X-ray mode on. Every box, exposed. Do it again to turn it off.",
        xrayOff: "X-ray mode off.",
    },

    terminal: {
        label: "Terminal",
        close: "Close terminal",
        command: "Command",
        welcome: 'gabriel@portfolio — type "help" to start.',
        help: [
            "Available commands:",
            "  whoami          who is this guy",
            "  ls              list case studies",
            "  cat <id>        read a case study (try: cat tests)",
            "  stack           what I work with",
            "  exp             career, short version",
            "  contact         where to find me",
            "  resume          download the resume",
            "  theme <mode>    light | dark | system",
            "  lang <code>     en | pt",
            "  xray            toggle x-ray mode",
            "  clear / exit",
            "Tab completes, arrows walk history.",
        ],
        whoami: "Porto Alegre, Brazil (UTC-3). Remote. Spec first, then code.",
        notFound: (name: string) => `command not found: ${name}. Try "help".`,
        catUsage: "usage: cat <id>   (see ls)",
        catMissing: (id: string) => `cat: ${id}: no such case study`,
        caseLabels: {
            problem: "problem",
            solution: "built",
            result: "result",
            stack: "stack",
        },
        downloading: "Downloading resume...",
        themeUsage: "usage: theme light | dark | system",
        themeSet: (mode: string) => `theme set to ${mode}`,
        langUsage: "usage: lang en | pt",
        langSet: "language set to English",
        xray: (on: boolean) =>
            `x-ray mode ${on ? "on" : "off"}. A nod to xray-labs.`,
        sudoDenied: "Nice try. Only one sudo command works here.",
        sudoGranted: [
            "[sudo] password for recruiter: ********",
            "Access granted. Opening LinkedIn...",
        ],
        rm: "rm: permission denied. This portfolio is immutable.",
        vim: "You are now stuck in vim. Just kidding, type exit.",
    },
};

export type Messages = typeof en;

export default en;
