import type { Messages } from "@lang/en";

const pt: Messages = {
    code: "pt-BR",
    numberFormat: "pt-BR",

    nav: {
        work: "Projetos",
        experience: "Experiência",
        about: "Sobre",
        contact: "Contato",
        menu: "Menu",
        skip: "Pular para o conteúdo",
    },

    theme: {
        legend: "Tema de cores",
        system: "Tema do sistema",
        light: "Tema claro",
        dark: "Tema escuro",
    },

    language: {
        label: "Idioma",
    },

    resume: {
        short: "Currículo",
        download: "Baixar currículo",
        full: "Baixar currículo completo",
    },

    home: {
        location: "Porto Alegre, Brasil (UTC-3). Aberto a vagas 100% remotas.",
        intro: "Construo e sou responsável por SaaS B2B multi-tenant para empresas dos EUA: a arquitetura, as filas, o tempo real e o deploy. Testes mais rápidos, pipelines mais rápidos, menos assinaturas.",
        viewWork: "Ver projetos",
        selectedWork: "Projetos em destaque",
        allCases: "Todos os cases",
        stack: "Com o que trabalho",
    },

    race: {
        title: "Rode uma suíte com mais de 6.000 testes",
        description:
            "Baseado em um projeto real: 30 minutos em série, 5 minutos em paralelo com bancos de tenant isolados.",
        run: "Rodar suíte",
        running: "Rodando",
        again: "Rodar de novo",
        serial: "Em série",
        parallel: "Em paralelo com bancos de tenant",
        tests: "testes",
        done: "O paralelo terminou em 05:00. Em série levaria 30:00: 83% menos espera em cada execução do CI.",
    },

    work: {
        title: "Projetos",
        intro: "A maior parte do meu código em produção é privada e protegida por NDA, então aqui ela aparece como cases, sem nomes de clientes. As notas técnicas estão no",
        problem: "Problema",
        solution: "O que construí",
        result: "Resultado",
        technologies: "Tecnologias",
        before: "Antes",
        after: "Depois",
        openSource: "Open source",
        coAuthor: "Coautor do",
        sdk: "um SDK PHP para o Azure Storage com driver de filesystem para Laravel, na organização xray-labs que criei com um amigo.",
    },

    projects: {
        tests: {
            metric: "83% mais rápido",
            metricLabel: "pipeline de CI",
            title: "Testes em paralelo com bancos de tenant isolados",
            summary:
                "Uma suíte com mais de 6.000 testes caiu de 30 para 5 minutos.",
            problem:
                "Uma suíte com mais de 6.000 testes em uma plataforma multi-tenant levava 30 minutos a cada execução do CI.",
            solution:
                "Dividi a suíte entre workers paralelos, cada um com seus próprios bancos de tenant isolados, para que os testes nunca compartilhem estado.",
            result: "Cinco minutos por execução, a cada push.",
        },
        pipeline: {
            metric: "10x",
            metricLabel: "de vazão",
            title: "Ingestão assíncrona de documentos na AWS Fargate",
            summary:
                "PDFs de contratos e cláusulas FAR: de 1 para 10 documentos a cada 2 minutos.",
            problem:
                "A leitura de PDFs de contratos e a ingestão de cláusulas FAR processavam um documento a cada 2 minutos.",
            solution:
                "Integrei o Laravel a um serviço assíncrono em Python de leitura de PDFs, escalado na AWS Fargate.",
            result: "Dez documentos a cada 2 minutos.",
        },
        feedback: {
            metric: "1 SaaS a menos",
            metricLabel: "assinatura cancelada",
            title: "Feedback dentro do app com triagem em Kanban",
            summary:
                "Substituí um serviço pago de feedback por funcionalidades que o cliente controla.",
            problem:
                "O cliente pagava um serviço de terceiros para receber bug reports e pedidos de funcionalidade dos clientes dele.",
            solution:
                "Um modal de report dentro do app com logs e capturas de tela, um quadro Kanban com drag-and-drop, e-mails automáticos de status e respostas lidas de uma caixa IMAP.",
            result: "O cliente cancelou o serviço externo e ganhou um fluxo melhor.",
        },
        auth: {
            metric: "Passkeys + 2FA",
            metricLabel: "Policies e Gates",
            title: "Autenticação para fornecedores do governo dos EUA",
            summary:
                "Autenticação em dois fatores, passkeys WebAuthn e autorização granular.",
            problem:
                "Fornecedores do governo federal precisavam de um login mais forte e de controle fino sobre quem pode fazer o quê.",
            solution:
                "Implementei autenticação em dois fatores e passkeys WebAuthn, e modelei as permissões com Policies e Gates granulares.",
            result: "Login resistente a phishing e controle de acesso por políticas em todo o app.",
        },
        reverb: {
            metric: "Self-hosted",
            metricLabel: "tempo real",
            title: "Do Pusher para o Laravel Reverb",
            summary:
                "Eventos em tempo real trazidos para casa, sem custo recorrente.",
            problem:
                "Os eventos em tempo real dependiam de um serviço pago de WebSocket.",
            solution:
                "Migrei o broadcasting para o Laravel Reverb self-hosted.",
            result: "As mesmas funcionalidades em tempo real, sem fatura de terceiros.",
        },
        monitor: {
            metric: "33 projetos",
            metricLabel: "monitorados",
            title: "Plataforma interna de monitoramento",
            summary: "Construída em um mês para ~100 pessoas.",
            problem:
                "A empresa não tinha uma visão única da saúde dos seus projetos e dos serviços externos de que eles dependem.",
            solution:
                "Um painel que acompanha Horizon, Redis e filas de cada projeto, além do status de AWS, GitHub, Bitbucket, Twilio e Claude, com alertas de instabilidade e queda.",
            result: "Um só lugar para ver o que está quebrado na empresa toda.",
        },
    },

    skills: {
        daily: "Uso diário",
        solid: "Sólido",
        learning: "Estudando",
    },

    experience: {
        title: "Experiência",
        intro: "A versão curta. A história completa, com o que aprendi em cada etapa, está no",
        degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
        degreeDetails:
            "FADERGS, Brasil · 2022 · Português (nativo), inglês (profissional pleno)",
        jobs: {
            devsquad: {
                org: "empresa de software dos EUA, remoto",
                period: "2022 – hoje",
                note: "Entrei como Júnior. Responsável técnico por um SaaS de compliance para o governo dos EUA desde 2024, um de dois engenheiros, com Tech Lead, QA e PM.",
            },
            clubeDoValor: {
                org: "Porto Alegre",
                period: "2021 – 2022",
                note: "Laravel, Livewire e JavaScript em plataformas de investimento. Meu primeiro código de verdade.",
            },
            zaffari: {
                org: "varejo",
                period: "2017 – 2021",
                note: "Aprendi VBA sozinho para automatizar a impressão de cartazes: de 2–3 horas para 15–20 minutos. Foi aqui que decidi virar desenvolvedor.",
            },
        },
    },

    about: {
        title: "Sobre",
        paragraphs: [
            "Sou engenheiro full-stack de Porto Alegre. Escrevi minha primeira automação em VBA quando trabalhava no marketing do varejo, e nunca mais parei.",
            "Hoje sou responsável pela parte técnica de uma plataforma de compliance para fornecedores do governo dos EUA, e estudo Go e Rust nas horas vagas.",
        ],
        howIWork: "Como eu trabalho",
        principles: [
            {
                title: "Spec primeiro",
                text: "A maior parte do ciclo de uma feature vai para modelar a arquitetura e os casos de borda. O código vem depois, com IA onde ajuda.",
            },
            {
                title: "Ownership",
                text: "Da primeira spec até produção, incluindo deploys, SSL, servidores e o incidente das 18h.",
            },
            {
                title: "Prova com número",
                text: "CI mais rápido, mais vazão, uma assinatura a menos. Gosto de trabalho com resultado que dá para medir.",
            },
        ],
        availability: "Disponibilidade",
        availabilityText:
            "Aberto a vagas 100% remotas no mundo todo. Consigo trabalhar no horário dos EUA a partir do UTC-3.",
    },

    contact: {
        title: "Contato",
        intro: "Aberto a vagas sênior full-stack e Laravel. O LinkedIn é o jeito mais rápido de falar comigo.",
        resume: "Currículo (PDF, em inglês)",
        download: "Baixar",
        newTab: "(abre em nova aba)",
    },

    footer: {
        terminalHint: "aperte ` em qualquer lugar",
        openTerminal: "Abrir terminal",
    },

    toast: {
        xrayOn: "Modo raio-x ligado. Todas as caixas expostas. Repita para desligar.",
        xrayOff: "Modo raio-x desligado.",
    },

    terminal: {
        label: "Terminal",
        close: "Fechar terminal",
        command: "Comando",
        welcome: 'gabriel@portfolio — digite "help" para começar.',
        help: [
            "Comandos disponíveis:",
            "  whoami          quem é esse cara",
            "  ls              lista os cases",
            "  cat <id>        lê um case (tente: cat tests)",
            "  stack           com o que trabalho",
            "  exp             carreira, versão curta",
            "  contact         onde me encontrar",
            "  resume          baixa o currículo",
            "  theme <modo>    light | dark | system",
            "  lang <código>   en | pt",
            "  xray            liga/desliga o modo raio-x",
            "  clear / exit",
            "Tab completa, setas navegam no histórico.",
        ],
        whoami: "Porto Alegre, Brasil (UTC-3). Remoto. Spec primeiro, código depois.",
        notFound: (name: string) =>
            `comando não encontrado: ${name}. Tente "help".`,
        catUsage: "uso: cat <id>   (veja ls)",
        catMissing: (id: string) => `cat: ${id}: case não encontrado`,
        caseLabels: {
            problem: "problema",
            solution: "solução",
            result: "resultado",
            stack: "stack",
        },
        downloading: "Baixando o currículo...",
        themeUsage: "uso: theme light | dark | system",
        themeSet: (mode: string) => `tema alterado para ${mode}`,
        langUsage: "uso: lang en | pt",
        langSet: "idioma alterado para português",
        xray: (on: boolean) =>
            `modo raio-x ${on ? "ligado" : "desligado"}. Uma homenagem ao xray-labs.`,
        sudoDenied: "Boa tentativa. Só um comando sudo funciona aqui.",
        sudoGranted: [
            "[sudo] senha do recrutador: ********",
            "Acesso liberado. Abrindo o LinkedIn...",
        ],
        rm: "rm: permissão negada. Este portfólio é imutável.",
        vim: "Agora você está preso no vim. Brincadeira, digite exit.",
    },
};

export default pt;
