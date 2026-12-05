import Alpine from "alpinejs";

import "@/style.css";

import { jobs, principles, projects, site, skills } from "@/data";
import icons from "@/icons";
import { complete, run } from "@/terminal";
import type { Contact, TermState, Theme } from "@/types";

const konamiCode = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
];

const prefersDark = matchMedia("(prefers-color-scheme: dark)");

const pages = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
];

const contacts: Contact[] = [
    {
        label: "LinkedIn",
        value: "linkedin.com/in/g-dramos",
        href: site.linkedin,
        icon: "linkedin",
        external: true,
    },
    {
        label: "GitHub",
        value: "github.com/gabrielderamos",
        href: site.github,
        icon: "github",
        external: true,
    },
    {
        label: "Resume (PDF)",
        value: "Download",
        href: site.resume,
        icon: "download",
        download: true,
    },
];

function formatClock(minutes: number): string {
    const seconds = Math.round(minutes * 60);
    const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
    const ss = String(seconds % 60).padStart(2, "0");

    return `${mm}:${ss}`;
}

function formatTests(fraction: number): string {
    return `${Math.round(fraction * 6000).toLocaleString("en-US")} / 6,000 tests`;
}

function isTyping(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;

    return (
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) ||
        target.isContentEditable
    );
}

function readStoredTheme(): Theme {
    try {
        const stored = localStorage.getItem("theme");
        return stored === "light" || stored === "dark" ? stored : "system";
    } catch {
        return "system";
    }
}

function storeTheme(theme: Theme): void {
    try {
        if (theme === "system") {
            localStorage.removeItem("theme");
        } else {
            localStorage.setItem("theme", theme);
        }
    } catch (error) {
        console.warn("Could not save the theme preference.", error);
    }
}

Alpine.data("portfolio", () => ({
    site,
    projects,
    jobs,
    skills,
    principles,
    pages,
    contacts,
    icons,
    page: "home",
    menu: false,
    theme: "system" as Theme,
    xray: false,
    toast: "",
    toastTimer: 0,
    konamiStep: 0,
    firstRoute: true,
    race: { progress: 0, running: false, done: false },
    term: {
        open: false,
        input: "",
        lines: [],
        history: [],
        cursor: 0,
    } as TermState,

    themes: [
        { id: "system", label: "System" },
        { id: "light", label: "Light" },
        { id: "dark", label: "Dark" },
    ] as { id: Theme; label: string }[],

    fields: [
        { key: "problem", label: "Problem" },
        { key: "solution", label: "What I built" },
        { key: "result", label: "Result" },
    ],

    get lanes() {
        const serial = this.race.progress;
        const parallel = Math.min(serial * 6, 1);

        return [
            {
                id: "serial",
                label: "Serial",
                highlight: false,
                pct: serial * 100,
                clock: formatClock(serial * 30),
                tests: formatTests(serial),
            },
            {
                id: "parallel",
                label: "Parallel across tenant databases",
                highlight: true,
                pct: parallel * 100,
                clock: formatClock(parallel * 5),
                tests: formatTests(parallel),
            },
        ];
    },

    init() {
        this.theme = readStoredTheme();
        this.applyTheme();
        prefersDark.addEventListener("change", () => this.applyTheme());

        this.route();
        window.addEventListener("hashchange", () => this.route());

        this.sayHi();
    },

    route() {
        const id = location.hash.replace(/^#\/?/, "") || "home";
        const current = pages.find(p => p.id === id);

        this.page = current ? current.id : "home";
        this.menu = false;
        document.title = current
            ? `${current.label} | ${site.name}`
            : `${site.name} | ${site.role}`;
        window.scrollTo(0, 0);

        if (!this.firstRoute) {
            this.$nextTick(() =>
                this.$refs.main.focus({ preventScroll: true }),
            );
        }

        this.firstRoute = false;
    },

    setTheme(theme: Theme) {
        this.theme = theme;
        storeTheme(theme);
        this.applyTheme();
    },

    applyTheme() {
        const dark =
            this.theme === "dark" ||
            (this.theme === "system" && prefersDark.matches);

        document.documentElement.classList.toggle("dark", dark);
    },

    runSuite() {
        if (this.race.running) return;

        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            this.race = { progress: 1, running: false, done: true };
            return;
        }

        this.race = { progress: 0, running: true, done: false };
        const start = performance.now();
        const duration = 9000;

        const tick = (now: number) => {
            this.race.progress = Math.min((now - start) / duration, 1);

            if (this.race.progress < 1) {
                requestAnimationFrame(tick);
            } else {
                this.race.running = false;
                this.race.done = true;
            }
        };

        requestAnimationFrame(tick);
    },

    sayHi() {
        const mono = "font: 600 13px ui-monospace, monospace;";

        console.log(
            "%c  ___ ___\n / __| _ \\\n| (_ |   /\n \\___|_|_\\",
            `${mono} color: #d92d20`,
        );
        console.log(
            '%cHey, fellow dev. You opened the console, so you are my kind of person.\nThere is more on this page than meets the eye: press ` (backtick) and type "help".',
            mono,
        );
        console.log("%cOld school? ↑ ↑ ↓ ↓ ← → ← → B A", `${mono} color: #888`);
    },

    onKeydown(event: KeyboardEvent) {
        if (isTyping(event.target)) return;

        const backtick =
            event.key === "`" ||
            event.key === "~" ||
            event.code === "Backquote";

        if (backtick && !this.term.open) {
            event.preventDefault();
            this.openTerm();
            return;
        }

        const expected = konamiCode[this.konamiStep] ?? "";

        if (event.key.toLowerCase() === expected.toLowerCase()) {
            this.konamiStep++;
        } else {
            this.konamiStep = event.key === konamiCode[0] ? 1 : 0;
        }

        if (this.konamiStep === konamiCode.length) {
            this.konamiStep = 0;
            this.toggleXray();
        }
    },

    toggleXray() {
        this.xray = !this.xray;
        document.documentElement.classList.toggle("xray", this.xray);
        this.showToast(
            this.xray
                ? "X-ray mode on. Every box, exposed. Do it again to turn it off."
                : "X-ray mode off.",
        );
    },

    showToast(message: string) {
        this.toast = message;
        clearTimeout(this.toastTimer);
        this.toastTimer = window.setTimeout(() => (this.toast = ""), 3500);
    },

    openTerm() {
        if (!this.term.lines.length) {
            this.term.lines = [
                { out: 'gabriel@portfolio — type "help" to start.' },
            ];
        }

        this.term.open = true;
        (this.$refs.terminal as HTMLDialogElement).showModal();
    },

    closeTerm() {
        (this.$refs.terminal as HTMLDialogElement).close();
    },

    onTermClose() {
        this.term.open = false;
    },

    submitCommand() {
        const input = this.term.input.trim();
        this.term.input = "";

        if (!input) return;

        this.term.history.push(input);
        this.term.cursor = this.term.history.length;
        this.term.lines.push({ cmd: input });

        run(this, input)
            .filter(Boolean)
            .forEach(line => this.term.lines.push({ out: line }));

        this.$nextTick(() => {
            const body = this.$refs.termBody;
            body.scrollTop = body.scrollHeight;
        });
    },

    onTermKeydown(event: KeyboardEvent) {
        const { history } = this.term;

        if (event.key === "ArrowUp" && history.length) {
            event.preventDefault();
            this.term.cursor = Math.max(0, this.term.cursor - 1);
            this.term.input = history[this.term.cursor] ?? "";
        }

        if (event.key === "ArrowDown" && history.length) {
            event.preventDefault();
            this.term.cursor = Math.min(history.length, this.term.cursor + 1);
            this.term.input = history[this.term.cursor] ?? "";
        }

        if (event.key === "Tab") {
            event.preventDefault();
            this.term.input = complete(this, this.term.input);
        }
    },
}));

Alpine.start();
