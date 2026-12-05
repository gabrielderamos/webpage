import { jobs, projects, site, skills } from "@/data";
import { isLocale } from "@lang";
import type { TerminalHost, Theme } from "@/types";

type Command = (host: TerminalHost, ...args: string[]) => string[];

const themes = new Set<string>(["light", "dark", "system"]);

function isTheme(value: string | undefined): value is Theme {
    return value !== undefined && themes.has(value);
}

function cat({ t }: TerminalHost, id?: string): string[] {
    if (!id) return [t.terminal.catUsage];

    const project = projects.find(p => p.id === id);

    if (!project) return [t.terminal.catMissing(id)];

    const copy = t.projects[project.id];
    const labels = t.terminal.caseLabels;

    return [
        `# ${copy.title}`,
        `${labels.problem.padEnd(10)}${copy.problem}`,
        `${labels.solution.padEnd(10)}${copy.solution}`,
        `${labels.result.padEnd(10)}${copy.result}`,
        `${labels.stack.padEnd(10)}${project.stack.join(", ")}`,
    ];
}

export const commands: Record<string, Command> = {
    help: ({ t }) => t.terminal.help,
    whoami: ({ t }) => [
        `${site.name}: ${site.role}, ${site.focus}.`,
        t.terminal.whoami,
    ],
    ls: ({ t }) =>
        projects.map(({ id }) => {
            const { metric, title } = t.projects[id];
            return `${id.padEnd(10)} ${metric.padEnd(18)} ${title}`;
        }),
    cat: (host, id) => cat(host, id),
    stack: ({ t }) =>
        skills.map(s => `${t.skills[s.id].padEnd(12)} ${s.items.join(", ")}`),
    exp: ({ t }) =>
        jobs.map(job => {
            const { period } = t.experience.jobs[job.id];
            return `${period.padEnd(12)} ${job.role}, ${job.company}`;
        }),
    contact: () => [`linkedin  ${site.linkedin}`, `github    ${site.github}`],
    resume: ({ t }) => {
        location.href = site.resume;
        return [t.terminal.downloading];
    },
    theme: (host, mode) => {
        if (!isTheme(mode)) return [host.t.terminal.themeUsage];

        host.setTheme(mode);
        return [host.t.terminal.themeSet(mode)];
    },
    lang: (host, code) => {
        if (!isLocale(code)) return [host.t.terminal.langUsage];

        host.setLocale(code);
        return [host.t.terminal.langSet];
    },
    xray: host => {
        host.toggleXray();
        return [host.t.terminal.xray(host.xray)];
    },
    sudo: ({ t }, ...args) => {
        if (args.join(" ") !== "hire-me") return [t.terminal.sudoDenied];

        window.open(site.linkedin, "_blank", "noopener");
        return t.terminal.sudoGranted;
    },
    rm: ({ t }) => [t.terminal.rm],
    vim: ({ t }) => [t.terminal.vim],
    clear: host => {
        host.term.lines = [];
        return [];
    },
    exit: host => {
        host.closeTerm();
        return [];
    },
};

export function run(host: TerminalHost, input: string): string[] {
    const [name = "", ...args] = input.split(/\s+/);
    const command = commands[name.toLowerCase()];

    if (!command) return [host.t.terminal.notFound(name)];

    return command(host, ...args);
}

export function complete(host: TerminalHost, input: string): string {
    const [name, arg] = input.split(/\s+/);
    const options =
        name === "cat" && arg !== undefined
            ? projects.map(p => `cat ${p.id}`)
            : Object.keys(commands).filter(c => c !== "sudo");

    const matches = options.filter(o => o.startsWith(input));

    if (matches.length === 1) {
        return matches[0] === "cat" ? "cat " : matches[0];
    }

    if (matches.length > 1) {
        host.term.lines.push({ out: matches.join("  ") });
    }

    return input;
}
