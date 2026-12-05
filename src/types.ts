export type Theme = "system" | "light" | "dark";

export interface Site {
    name: string;
    role: string;
    focus: string;
    linkedin: string;
    github: string;
    resume: string;
    resumeName: string;
}

export interface Bar {
    label: string;
    pct: number;
    highlight?: boolean;
}

export interface Project {
    id: string;
    metric: string;
    metricLabel: string;
    title: string;
    summary: string;
    problem: string;
    solution: string;
    result: string;
    stack: string[];
    bars?: Bar[];
}

export interface Job {
    role: string;
    org: string;
    period: string;
    note: string;
}

export interface SkillGroup {
    level: string;
    pct: number;
    items: string[];
}

export interface Principle {
    title: string;
    text: string;
}

export interface Contact {
    label: string;
    value: string;
    href: string;
    icon: "linkedin" | "github" | "download";
    external?: boolean;
    download?: boolean;
}

export type TermLine = { cmd: string } | { out: string };

export interface TermState {
    open: boolean;
    input: string;
    lines: TermLine[];
    history: string[];
    cursor: number;
}

export interface TerminalHost {
    xray: boolean;
    term: TermState;
    setTheme(theme: Theme): void;
    toggleXray(): void;
    closeTerm(): void;
}
