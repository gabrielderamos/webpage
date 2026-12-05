import type { Locale, Messages } from "@lang";

export type Theme = "system" | "light" | "dark";

export type ProjectId = keyof Messages["projects"];
export type JobId = keyof Messages["experience"]["jobs"];
export type SkillLevel = keyof Messages["skills"];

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
    stage: "before" | "after";
    value: string;
    pct: number;
}

export interface Project {
    id: ProjectId;
    stack: string[];
    bars?: Bar[];
}

export interface Job {
    id: JobId;
    role: string;
    company: string;
}

export interface SkillGroup {
    id: SkillLevel;
    pct: number;
    items: string[];
}

export interface Contact {
    id: "linkedin" | "github" | "resume";
    label?: string;
    href: string;
    icon: "linkedin" | "github" | "download";
    value?: string;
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
    t: Messages;
    xray: boolean;
    term: TermState;
    setTheme(theme: Theme): void;
    setLocale(locale: Locale): void;
    toggleXray(): void;
    closeTerm(): void;
}
