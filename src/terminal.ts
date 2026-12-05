import { jobs, projects, site, skills } from "@/data";
import type { TerminalHost, Theme } from "@/types";

type Command = (host: TerminalHost, ...args: string[]) => string[];

const themes = new Set<string>(["light", "dark", "system"]);

const help = [
    "Available commands:",
    "  whoami          who is this guy",
    "  ls              list case studies",
    "  cat <id>        read a case study (try: cat tests)",
    "  stack           what I work with",
    "  exp             career, short version",
    "  contact         where to find me",
    "  resume          download the resume",
    "  theme <mode>    light | dark | system",
    "  xray            toggle x-ray mode",
    "  clear / exit",
    "Tab completes, arrows walk history.",
];

function isTheme(value: string | undefined): value is Theme {
    return value !== undefined && themes.has(value);
}

function cat(id?: string): string[] {
    if (!id) return ["usage: cat <id>   (see ls)"];

    const project = projects.find(p => p.id === id);

    if (!project) return [`cat: ${id}: no such case study`];

    return [
        `# ${project.title}`,
        `problem   ${project.problem}`,
        `built     ${project.solution}`,
        `result    ${project.result}`,
        `stack     ${project.stack.join(", ")}`,
    ];
}

export const commands: Record<string, Command> = {
    help: () => help,
    whoami: () => [
        `${site.name}: ${site.role}, ${site.focus}.`,
        "Porto Alegre, Brazil (UTC-3). Remote. Spec first, then code.",
    ],
    ls: () =>
        projects.map(
            p => `${p.id.padEnd(10)} ${p.metric.padEnd(16)} ${p.title}`,
        ),
    cat: (_host, id) => cat(id),
    stack: () => skills.map(s => `${s.level.padEnd(12)} ${s.items.join(", ")}`),
    exp: () =>
        jobs.map(
            j => `${j.period.padEnd(12)} ${j.role}, ${j.org.split(" · ")[0]}`,
        ),
    contact: () => [`linkedin  ${site.linkedin}`, `github    ${site.github}`],
    resume: () => {
        location.href = site.resume;
        return ["Downloading resume..."];
    },
    theme: (host, mode) => {
        if (!isTheme(mode)) return ["usage: theme light | dark | system"];

        host.setTheme(mode);
        return [`theme set to ${mode}`];
    },
    xray: host => {
        host.toggleXray();
        return [`x-ray mode ${host.xray ? "on" : "off"}. A nod to xray-labs.`];
    },
    sudo: (_host, ...args) => {
        if (args.join(" ") !== "hire-me") {
            return ["Nice try. Only one sudo command works here."];
        }

        window.open(site.linkedin, "_blank", "noopener");
        return [
            "[sudo] password for recruiter: ********",
            "Access granted. Opening LinkedIn...",
        ];
    },
    rm: () => ["rm: permission denied. This portfolio is immutable."],
    vim: () => ["You are now stuck in vim. Just kidding, type exit."],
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

    if (!command) return [`command not found: ${name}. Try "help".`];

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
