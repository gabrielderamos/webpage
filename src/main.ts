import Alpine from "alpinejs";
import "@css/app.css";

import { jobs, projects, site, skills } from "@/data";
import icons from "@/icons";
import {
    detectLocale,
    languages,
    messages,
    storeLocale,
    type Locale,
} from "@lang";
import { read, write } from "@/storage";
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

const pages = ["work", "experience", "about", "contact"] as const;

type Page = (typeof pages)[number];

const contacts: Contact[] = [
    {
        id: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/g-dramos",
        href: site.linkedin,
        icon: "linkedin",
        external: true,
    },
    {
        id: "github",
        label: "GitHub",
        value: "github.com/gabrielderamos",
        href: site.github,
        icon: "github",
        external: true,
    },
    {
        id: "resume",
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

function isPage(value: string): value is Page {
    return (pages as readonly string[]).includes(value);
}

function isTyping(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;

    return (
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) ||
        target.isContentEditable
    );
}

function readStoredTheme(): Theme {
    const stored = read("theme");
    return stored === "light" || stored === "dark" ? stored : "system";
}

Alpine.data("portfolio", () => ({
    site,
    projects,
    jobs,
    skills,
    pages,
    contacts,
    icons,
    languages,
    page: "home" as Page | "home",
    locale: "en" as Locale,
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

    themes: ["system", "light", "dark"] as Theme[],

    fields: ["problem", "solution", "result"] as const,

    get t() {
        return messages[this.locale];
    },

    get lanes() {
        const serial = this.race.progress;
        const parallel = Math.min(serial * 6, 1);
        const numbers = new Intl.NumberFormat(this.t.numberFormat);
        const tests = (fraction: number) =>
            `${numbers.format(Math.round(fraction * 6000))} / ${numbers.format(6000)} ${this.t.race.tests}`;

        return [
            {
                id: "serial",
                label: this.t.race.serial,
                highlight: false,
                pct: serial * 100,
                clock: formatClock(serial * 30),
                tests: tests(serial),
            },
            {
                id: "parallel",
                label: this.t.race.parallel,
                highlight: true,
                pct: parallel * 100,
                clock: formatClock(parallel * 5),
                tests: tests(parallel),
            },
        ];
    },

    init() {
        this.theme = readStoredTheme();
        this.applyTheme();
        prefersDark.addEventListener("change", () => this.applyTheme());

        this.locale = detectLocale();
        this.applyLocale();

        this.route();
        window.addEventListener("hashchange", () => this.route());

        this.sayHi();
    },

    route() {
        const id = location.hash.replace(/^#\/?/, "");

        this.page = isPage(id) ? id : "home";
        this.menu = false;
        this.updateTitle();
        window.scrollTo(0, 0);

        if (!this.firstRoute) {
            void this.$nextTick(() =>
                this.$refs.main.focus({ preventScroll: true }),
            );
        }

        this.firstRoute = false;
    },

    updateTitle() {
        document.title =
            this.page === "home"
                ? `${site.name} | ${site.role}`
                : `${this.t.nav[this.page]} | ${site.name}`;
    },

    setTheme(theme: Theme) {
        this.theme = theme;
        write("theme", theme === "system" ? null : theme);
        this.applyTheme();
    },

    applyTheme() {
        const dark =
            this.theme === "dark" ||
            (this.theme === "system" && prefersDark.matches);

        document.documentElement.classList.toggle("dark", dark);
    },

    setLocale(locale: Locale) {
        this.locale = locale;
        storeLocale(locale);
        this.applyLocale();
    },

    applyLocale() {
        document.documentElement.lang = this.t.code;
        this.updateTitle();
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
        this.showToast(this.xray ? this.t.toast.xrayOn : this.t.toast.xrayOff);
    },

    showToast(message: string) {
        this.toast = message;
        clearTimeout(this.toastTimer);
        this.toastTimer = window.setTimeout(() => (this.toast = ""), 3500);
    },

    openTerm() {
        if (!this.term.lines.length) {
            this.term.lines = [{ out: this.t.terminal.welcome }];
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

        void this.$nextTick(() => {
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
