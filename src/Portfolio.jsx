import React, { useState, useEffect, useRef } from 'react';

const Portfolio = () => {
    const [currentLang, setCurrentLang] = useState('pt');
    const [isDarkTheme, setIsDarkTheme] = useState(true);
    const [visibleSections, setVisibleSections] = useState(new Set());
    const [typewriterText, setTypewriterText] = useState('');
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState({});
    const [formStatus, setFormStatus] = useState('');
    const observerRef = useRef();

    const translations = {
        pt: {
            nav: {
                home: "Home",
                about: "Sobre",
                skills: "Skills",
                experience: "Experiência",
                projects: "Projetos",
                contact: "Contato"
            },
            hero: {
                greeting: "Olá, eu sou",
                name: "Carlos Intrieri",
                title: "Desenvolvedor de Software Backend Java & Filósofo",
                subtitle: "Criando experiências digitais únicas com código e reflexão",
                cta: "Vamos conversar",
                typewriterTexts: [
                    "Desenvolvedor de Software Backend Java & Filósofo",
                    "Desenvolvedor de Software Backend Java",
                    "Filósofo & Programador",
                    "Criador de Soluções Digitais"
                ]
            },
            about: {
                title: "Sobre Mim",
                description: "Sou Carlos Intrieri, uma combinação única de filósofo e desenvolvedor. Minha jornada começou na filosofia, onde aprendi a questionar, analisar e buscar a essência das coisas. Essa base filosófica se tornou minha maior força no desenvolvimento de software.",
                passion: "Paixão pelo Conhecimento",
                passionDesc: "Vivo pelo aprendizado contínuo, sempre buscando novas tecnologias e metodologias.",
                philosophy: "Pensamento Crítico",
                philosophyDesc: "Aplico o rigor filosófico na resolução de problemas complexos de programação.",
                wine: "Sommelier de Vinhos",
                wineDesc: "Especialista em vinhos, aplicando a mesma precisão na degustação e no código.",
                music: "Entusiasta Musical",
                musicDesc: "A música inspira minha criatividade e ritmo de desenvolvimento."
            },
            skills: {
                title: "Minhas Competências"
            },
            experience: {
                title: "Experiência Profissional",
                experiences: [
                    {
                        period: "2024 - Atual",
                        role: "Estudante de Desenvolvimento de Software Multiplataforma",
                        company: "FATEC São José dos Campos",
                        description: "Curso superior em tecnologia com ênfase em desenvolvimento de software, banco de dados, metodologias ágeis e programação multiplataforma."
                    },
                    {
                        period: "2022 - 2023",
                        role: "Técnico em Desenvolvimento de Sistemas",
                        company: "ETEC Machado de Assis",
                        description: "Formação técnica em desenvolvimento de sistemas com foco em linguagens de programação diversas e metodologias de desenvolvimento."
                    },
                    {
                        period: "2015 - 2017",
                        role: "Bacharel em Filosofia",
                        company: "Faculdade Dehoniana",
                        description: "A filosofia me ensinou a pensar criticamente, questionar pressupostos e buscar a essência dos problemas. Esta base filosófica tornou-se fundamental no meu desenvolvimento como programador."
                    }
                ]
            },
            projects: {
                title: "Projetos em Destaque",
                viewProject: "Ver Projeto",
                viewCode: "Acessar GitHub",
                viewDetails: "Ver Detalhes",
                closeModal: "Fechar",
                partner: "Parceiro",
                period: "Período",
                role: "Função",
                technologies: "Tecnologias",
                description: "Descrição",
                contributions: "Contribuições",
                hardSkills: "Hard Skills",
                softSkills: "Soft Skills",
                projects: [
                    {
                        id: "sidequest",
                        title: "SideQuest",
                        subtitle: "Sistema de Gestão de Tarefas com Autenticação JWT",
                        description: "Sistema de gerenciamento de tarefas com controle de acesso baseado em perfis, autenticação JWT via Spring Security e acompanhamento de progresso.",
                        partner: "GSW",
                        period: "3º Semestre - 2024",
                        role: "Backend Java Developer",
                        mediaType: "image",
                        media: [
                            "/YNTAX.png"
                        ],
                        technologies: [
                            { name: "Java", color: "#f89820" },
                            { name: "Spring Boot", color: "#6DB33F" },
                            { name: "Spring Security", color: "#6DB33F" },
                            { name: "MongoDB", color: "#4DB33D" },
                            { name: "React", color: "#61DAFB" },
                            { name: "Tailwind CSS", color: "#38BDF8" }
                        ],
                        longDescription: "O SideQuest é um sistema de gestão de tarefas desenvolvido pela equipe Syntax seguindo metodologia ágil com sprints, dailies, reviews e retrospectivas. O backend foi construído em Java com Spring Boot, com autenticação e autorização implementadas via Spring Security utilizando tokens JWT, garantindo controle de acesso baseado em perfis de usuário. O sistema conta com um microsserviço dedicado de anexos, responsável pelo upload de arquivos e integração entre frontend e backend. A persistência de dados foi feita em MongoDB, e o frontend em React com Tailwind CSS oferece interface para criação, edição, exclusão e acompanhamento de status das tarefas.",
                        contributions: "Atuei no desenvolvimento backend, criando endpoints REST para criação, edição e exclusão de tarefas e usuários. Implementei a camada de autenticação e controle de acesso baseado em perfis utilizando Spring Security e JWT, garantindo que cada usuário tivesse acesso apenas às funcionalidades permitidas pelo seu perfil. Desenvolvi o microsserviço de anexos, responsável pelo upload de arquivos e sua integração com o restante do sistema. Também contribuí com funcionalidades de gerenciamento de tarefas, atualização de status e acompanhamento de progresso, mantendo o código organizado e integrado ao frontend.",
                        hardSkills: "Desenvolvimento backend em Java com Spring Boot, configuração de segurança e autenticação stateless com Spring Security e JWT, controle de acesso baseado em perfis (role-based access control), criação de APIs REST para CRUD de tarefas e usuários, desenvolvimento de microsserviço de upload de arquivos, persistência de dados com MongoDB, integração entre backend Java e frontend React via consumo de APIs REST.",
                        softSkills: "Aprimorei minhas habilidades colaborativas atuando de forma integrada com o time em metodologia ágil, sempre com postura proativa para resolver impedimentos. Desenvolvi maior capacidade de comunicação técnica ao discutir decisões de arquitetura de segurança com a equipe, e fortaleci minha atenção a detalhes ao implementar controle de acesso, onde pequenos erros de configuração podem gerar falhas de segurança significativas."
                    },
                    {
                        id: "envirosense",
                        title: "EnviroSense",
                        subtitle: "Plataforma de Monitoramento de Estações Meteorológicas com IoT",
                        description: "Sistema completo de monitoramento meteorológico em tempo real com integração IoT via MQTT, duplo banco de dados (MongoDB + PostgreSQL), alertas automáticos e dashboard com gráficos dinâmicos.",
                        partner: "Tecsus",
                        period: "2026-1",
                        role: "Desenvolvedor Backend / Full-Stack",
                        mediaType: "logo",
                        media: [],
                        technologies: [
                            { name: "React", color: "#61DAFB" },
                            { name: "Node.js", color: "#339933" },
                            { name: "Express", color: "#374151" },
                            { name: "PostgreSQL", color: "#336791" },
                            { name: "MongoDB", color: "#4DB33D" },
                            { name: "Python", color: "#3776AB" },
                            { name: "MQTT", color: "#660066" },
                            { name: "JWT", color: "#D63AFF" },
                            { name: "Bootstrap", color: "#7952B3" },
                            { name: "Chart.js", color: "#FF6384" }
                        ],
                        longDescription: "O EnviroSense é uma plataforma web completa para monitoramento de estações meteorológicas desenvolvida em parceria com a Tecsus. O sistema integra dispositivos IoT via protocolo MQTT, onde simuladores Python publicam dados meteorológicos em tempo real para um broker MQTT público. Os dados percorrem um fluxo de duplo banco de dados: primeiro são armazenados temporariamente no MongoDB Atlas (nuvem), e em seguida transferidos automaticamente para o PostgreSQL via serviço de transferência que roda a cada 10 segundos, resolvendo relacionamentos de estações e parâmetros e aplicando fatores de calibração. O frontend React exibe dashboards com gráficos dinâmicos por estação e parâmetro, medições em tempo real, e sistema de alertas automáticos que escala severidade para crítico quando valores ultrapassam limites configurados.",
                        contributions: "Desenvolvi toda a arquitetura do sistema de ponta a ponta. No backend, implementei o serviço de transferência MongoDB → PostgreSQL com resolução automática de id_estacao e id_parametro via JOIN, busca parcial de parâmetros para compatibilidade de nomes customizados, e verificação automática de alertas após cada medição inserida. Corrigi o fluxo completo de autenticação JWT, o modelo de estações para salvar uid corretamente, e criei o sistema de migration para corrigir bancos existentes sem perda de dados. No frontend, separei o histórico do Dashboard das medições em tempo real, implementei a rota /medicoes/historico com ROW_NUMBER() para garantir que todas as estações aparecem independentemente do volume de dados, adicionei campos valor_min e valor_max nos alertas, e desenvolvi o sistema de avisos automáticos que detecta valores extremos e exibe mensagens com emojis na aba Alertas com auto-remoção em 10 segundos.",
                        hardSkills: "Node.js e Express para API REST com autenticação JWT. PostgreSQL com queries avançadas usando DISTINCT ON, ROW_NUMBER() OVER PARTITION BY e JOINs complexos. MongoDB Atlas com Mongoose para armazenamento temporário de medições IoT. Python com Paho-MQTT para simuladores e receptor de dados. React com hooks (useState, useEffect, useRef) para interface reativa. Chart.js para gráficos dinâmicos de séries temporais. Protocolo MQTT para comunicação IoT em tempo real. Bootstrap 5 para UI responsiva. Bcrypt para hash de senhas e JWT para autenticação stateless.",
                        softSkills: "Capacidade analítica apurada para diagnosticar problemas complexos de fluxo de dados em sistemas distribuídos, como a identificação da raiz do problema no uid de estações que bloqueava toda a cadeia de medições. Persistência e raciocínio sistemático para depurar inconsistências entre múltiplos serviços rodando simultaneamente. Comunicação técnica precisa para descrever e resolver problemas incrementalmente. Proatividade para antecipar problemas de escalabilidade, como o LIMIT fixo que impedia novas estações de aparecer no Dashboard."
                    },
                    {
                        id: "smartfarm",
                        title: "SmartFarm",
                        subtitle: "Sistema de Monitoramento para Estufa Inteligente",
                        description: "Sistema desenvolvido para monitoramento de estufa inteligente, onde dados vindos da estufa são armazenados e analisados em tempo real.",
                        partner: "FATEC + Equipe I9",
                        period: "3º Semestre - 2024",
                        role: "Scrum Master & Backend / Full-Stack Developer",
                        mediaType: "video",
                        media: [
                            "/smart_farm_1.gif"
                        ],
                        technologies: [
                            { name: "HTML5", color: "#e34c26" },
                            { name: "CSS3", color: "#1572b6" },
                            { name: "JavaScript", color: "#f7df1e" },
                            { name: "Flask", color: "#000000" },
                            { name: "Python", color: "#3776ab" }
                        ],
                        longDescription: "Este projeto foi desenvolvido em parceria com a FATEC e a equipe I9, utilizando metodologia ágil Scrum para simular um ambiente real de desenvolvimento. O sistema foi criado para monitorar estufas inteligentes através da coleta, armazenamento e análise de dados ambientais. Implementei funcionalidades de processamento de dados em tempo real, criação de dashboards interativos e sistema de filtros. O backend foi desenvolvido em Flask com Python, gerenciando toda a lógica de negócio e persistência de dados. No frontend, utilizei JavaScript puro para criar visualizações dinâmicas e filtros avançados. Como primeiro projeto na Fatec, enfrentamos desafios com a organização das APIs e integração da equipe, mas foi uma experiência fundamental de aprendizado.",
                        contributions: "Como Scrum Master, fui responsável pela organização da equipe, condução das cerimônias ágeis e remoção de impedimentos. No desenvolvimento, atuei tanto no frontend quanto no backend, criando a arquitetura de processamento de dados dos sensores, implementando rotas da API para comunicação entre sistemas, e desenvolvendo a interface gráfica com gráficos dinâmicos e sistema de filtros para análise de dados históricos. Também implementei funcionalidades de autenticação e validação de dados.",
                        hardSkills: "Desenvolvimento de interfaces responsivas com HTML5 e CSS3, manipulação avançada do DOM e requisições assíncronas com JavaScript, criação de APIs REST com Flask, modelagem e persistência de dados, processamento de dados em Python, implementação de gráficos dinâmicos com bibliotecas JavaScript, sistema de filtros avançados e validações tanto no frontend quanto no backend.",
                        softSkills: "Liderança como Scrum Master coordenando uma equipe em metodologia ágil, gestão de conflitos e facilitação de comunicação entre membros, organização e priorização de tarefas em sprints, trabalho em equipe em ambiente de aprendizado inicial, adaptabilidade diante de desafios técnicos e organizacionais, proatividade na resolução de problemas e assunção de responsabilidades desde o início do curso."
                    },
                    {
                        id: "invsort",
                        title: "Inv.Sort",
                        subtitle: "Sistema Para Gestão de Estoque",
                        description: "Aplicação web para gerenciamento de estoque empresarial com análise de dados, controle de produtos e relatórios avançados.",
                        partner: "FATEC",
                        period: "2º Semestre - 2024",
                        role: "Backend / Full-Stack Developer",
                        mediaType: "carousel",
                        media: [
                            "/inv_sort1.png"
                        ],
                        technologies: [
                            { name: "React", color: "#61dafb" },
                            { name: "Tailwind CSS", color: "#06b6d4" },
                            { name: "Express.js", color: "#000000" },
                            { name: "Prisma ORM", color: "#2d3748" },
                            { name: "Axios", color: "#5a29e4" }
                        ],
                        longDescription: "Sistema desenvolvido para simular um ambiente real de desenvolvimento com metodologia ágil, criando uma aplicação web capaz de armazenar, analisar e gerenciar dados de estoque para uma empresa fictícia. O sistema oferece controle completo sobre o inventário, permitindo cadastro detalhado de produtos com múltiplos atributos, organização por categorias, gestão de movimentações de entrada e saída, e registro completo do histórico de operações. Implementei dashboards com visualização de dados através de gráficos, tabelas dinâmicas com filtros e ordenação, formulários com validação robusta, e integração completa entre frontend e backend. O projeto utilizou React com Tailwind CSS no frontend para criar uma interface moderna e intuitiva, e Express.js com Prisma ORM no backend para gerenciar a lógica de negócio e persistência dos dados. Apesar dos resultados técnicos alcançados, houve alguns desafios com a integração e alinhamento da equipe, além de falta de cuidado em alguns aspectos da apresentação final.",
                        contributions: "Atuei como desenvolvedor full stack responsável por criar tanto a interface quanto a lógica de negócio da aplicação. No frontend, desenvolvi uma interface moderna e totalmente responsiva utilizando React e Tailwind CSS, criando componentes reutilizáveis como dashboard de gerenciamento com cards informativos, tabelas dinâmicas com funcionalidades de filtro, ordenação e paginação, formulários complexos com validação em tempo real, e modais para ações específicas. No backend, trabalhei com Express.js e Prisma ORM para criar rotas REST, implementar a camada de acesso aos dados, gerenciar transações e garantir validações de negócio. Também contribuí na integração entre as camadas através do Axios para requisições HTTP.",
                        hardSkills: "Construção de interfaces dinâmicas e responsivas com React, utilizando hooks (useState, useEffect, useContext) e componentização eficiente, estilização moderna e utilitária com Tailwind CSS, integração com APIs REST usando Axios para requisições HTTP assíncronas, desenvolvimento de rotas e middlewares com Express.js, modelagem e manipulação de dados com Prisma ORM, validações tanto no frontend quanto no backend, implementação de filtros dinâmicos e ordenação de dados, gerenciamento de estado da aplicação.",
                        softSkills: "Persistência e determinação para superar desafios técnicos e organizacionais, capacidade de trabalho em equipe mesmo em contextos difíceis, gestão autônoma de tempo e prioridades para manter entregas dentro do prazo, flexibilidade para se adaptar a mudanças de requisitos durante as sprints, comunicação efetiva para alinhamento de expectativas, proatividade na identificação e resolução de problemas antes que se tornem impedimentos críticos, resiliência diante de dificuldades de integração da equipe."
                    },
                    {
                        id: "gridsight",
                        title: "GridSight",
                        subtitle: "Planejamento de Cobertura de Radiofrequência para Redes de Sensores em Sistemas de Distribuição de Energia",
                        description: "Plataforma que posiciona o menor número de gateways de rádio usando a infraestrutura existente da rede elétrica, com dados reais da BDGD/ANEEL, relevo SRTM e mapa interativo.",
                        partner: "Tecsys",
                        period: "2026-2",
                        role: "Desenvolvedor Full-Stack, Flutter e Spring Boot",
                        mediaType: "banner",
                        media: [
                            "/gridsight.png"
                        ],
                        technologies: [
                            { name: "Flutter", color: "#02569B" },
                            { name: "Dart", color: "#0175C2" },
                            { name: "Java", color: "#f89820" },
                            { name: "Spring Boot", color: "#6DB33F" },
                            { name: "MySQL", color: "#4479A1" },
                            { name: "Python", color: "#3776AB" },
                            { name: "OpenStreetMap", color: "#5A9E4B" },
                            { name: "QGIS", color: "#589632" },
                            { name: "Git / GitHub", color: "#24292f" }
                        ],
                        longDescription: "O GridSight foi desenvolvido pela equipe The Wolf, na Fatec São José dos Campos, em parceria com a Tecsys, que é também a cliente do projeto. O desafio era posicionar o menor número possível de gateways de rádio, aproveitando postes, subestações e chaves que já existem na rede elétrica, para cobrir os sensores de monitoramento de uma região. Importamos dados reais da BDGD, publicada pela ANEEL, por distribuidora, e um algoritmo guloso escolhe os locais candidatos que cobrem a maior parte dos ativos. O cálculo considera o relevo do terreno (SRTM), porque um morro entre o gateway e o ativo derruba o enlace mesmo dentro do alcance. O frontend em Flutter mostra um mapa interativo com ativos, candidatos, gateways, mapa de calor, redundância e cores por distribuidora, e também roda no celular Android. O backend em Spring Boot com MySQL guarda os cenários, que podem ser comparados lado a lado e exportados em PDF.",
                        contributions: "Atuei como desenvolvedor full-stack. No backend, trabalhei no relevo: o servidor passou a baixar sozinho os mapas de elevação SRTM, sem arquivos copiados à mão, e reduzi a espera da otimização. Também tirei as credenciais do código, usando variáveis de ambiente. Em Python, escrevi o script que baixa os arquivos JSON da BDGD e os transforma em banco de dados MySQL. No frontend em Flutter, corrigi o mapa de calor, completei o mapa com todos os ativos e candidatos, com cores por distribuidora, e fiz o nome da distribuidora aparecer ao tocar em cada ponto. Criei os gráficos que simulam a altura do terreno e o alcance do rádio, o botão de apagar resultados salvos na página de Indicadores e a exportação de quase todos os documentos do aplicativo em PDF. Também gerei o aplicativo Android, instalado por cabo, e organizei o código no GitHub da equipe.",
                        hardSkills: "Desenvolvimento mobile e web com Flutter e Dart, mapas interativos com flutter_map e OpenStreetMap, gráficos com fl_chart e geração de PDF. Backend em Java com Spring Boot e API REST, modelagem e persistência em MySQL. Tratamento de dados geográficos (BDGD/ANEEL e QGIS) e carga de dados com Python. Análise de relevo com dados SRTM e cálculo de cobertura de rádio, algoritmo guloso de otimização e versionamento com Git e GitHub.",
                        softSkills: "Por ter sido um trabalho individual, desenvolvi bastante autonomia e autogestão: planejei as entregas, defini as prioridades e conduzi o projeto do início ao fim, sem depender de outra pessoa para destravar uma etapa. Aprendi sozinho tecnologias novas para mim, como Flutter, dados de relevo SRTM e a base geográfica da ANEEL, o que reforçou minha capacidade de estudar de forma independente. Trabalhei sob prazo curto e aprendi a decidir o que entregar primeiro e o que deixar para depois. Exercitei a resiliência e a persistência ao depurar problemas que atravessavam vários serviços ao mesmo tempo, como banco de dados, backend, aplicativo e conexão com o celular, e a manter a calma e a lógica até achar a causa. Desenvolvi atenção a detalhes e responsabilidade com segurança, ao tirar senhas do código e do GitHub. Melhorei minha comunicação técnica ao explicar o trabalho para o parceiro Tecsys e ao documentar o projeto com README, slides e relatórios em PDF. Também usei meu pensamento crítico, herdado da filosofia, para questionar cada resultado do mapa e do algoritmo antes de dá-lo como correto, e me adaptei a mudanças de rumo, como trocar os arquivos de relevo manuais pelo download automático."
                    }

                ]
            },
            contact: {
                title: "Vamos Construir Algo Juntos",
                subtitle: "Estou sempre aberto para discutir novas oportunidades e projetos interessantes",
                name: "Nome",
                email: "Email",
                subject: "Assunto",
                message: "Mensagem",
                send: "Enviar Mensagem",
                contactInfo: "Informações de Contato",
                location: "Localização",
                info: {
                    location: "Caçapava, SP - Brasil",
                    email: "cjdintrieri@gmail.com"
                }
            }
        },
        en: {
            nav: {
                home: "Home",
                about: "About",
                skills: "Skills",
                experience: "Experience",
                projects: "Projects",
                contact: "Contact"
            },
            hero: {
                greeting: "Hello, I'm",
                name: "Carlos Intrieri",
                title: "Java Backend Software Developer & Philosopher",
                subtitle: "Creating unique digital experiences with code and reflection",
                cta: "Let's talk",
                typewriterTexts: [
                    "Java Backend Software Developer & Philosopher",
                    "Java Backend Software Developer",
                    "Philosopher & Programmer",
                    "Digital Solutions Creator"
                ]
            },
            about: {
                title: "About Me",
                description: "I'm Carlos Intrieri, a unique combination of philosopher and developer. My journey began in philosophy, where I learned to question, analyze and seek the essence of things. This philosophical foundation became my greatest strength in software development.",
                passion: "Passion for Knowledge",
                passionDesc: "I live for continuous learning, always seeking new technologies and methodologies.",
                philosophy: "Critical Thinking",
                philosophyDesc: "I apply philosophical rigor in solving complex programming problems.",
                wine: "Wine Sommelier",
                wineDesc: "Wine expert, applying the same precision in tasting and in code.",
                music: "Music Enthusiast",
                musicDesc: "Music inspires my creativity and development rhythm."
            },
            skills: {
                title: "My Skills"
            },
            experience: {
                title: "Professional Experience",
                experiences: [
                    {
                        period: "2024 - Current",
                        role: "Multiplatform Software Development Student",
                        company: "FATEC São José dos Campos",
                        description: "Higher technology course with emphasis on software development, databases, agile methodologies and multiplatform programming."
                    },
                    {
                        period: "2022 - 2023",
                        role: "Systems Development Technician",
                        company: "ETEC Machado de Assis",
                        description: "Technical training in systems development with focus on diverse programming languages and development methodologies."
                    },
                    {
                        period: "2015 - 2017",
                        role: "Bachelor in Philosophy",
                        company: "Faculdade Dehoniana",
                        description: "Philosophy taught me to think critically, question assumptions and seek the essence of problems. This philosophical foundation became fundamental in my development as a programmer."
                    }
                ]
            },
            projects: {
                title: "Featured Projects",
                viewProject: "View Project",
                viewCode: "View Code",
                viewDetails: "View Details",
                closeModal: "Close",
                partner: "Partner",
                period: "Period",
                role: "Role",
                technologies: "Technologies",
                description: "Description",
                contributions: "Contributions",
                hardSkills: "Hard Skills",
                softSkills: "Soft Skills",
                projects: [
                    {
                        id: "sidequest",
                        title: "SideQuest",
                        subtitle: "Task Management System with JWT Authentication",
                        description: "Task management system with role-based access control, JWT authentication via Spring Security and progress tracking.",
                        partner: "GSW",
                        period: "3rd Semester - 2024",
                        role: "Backend Java Developer",
                        mediaType: "image",
                        media: [
                            "/YNTAX.png"
                        ],
                        technologies: [
                            { name: "Java", color: "#f89820" },
                            { name: "Spring Boot", color: "#6DB33F" },
                            { name: "Spring Security", color: "#6DB33F" },
                            { name: "MongoDB", color: "#4DB33D" },
                            { name: "React", color: "#61DAFB" },
                            { name: "Tailwind CSS", color: "#38BDF8" }
                        ],
                        longDescription: "SideQuest is a task management system developed by the Syntax team following agile methodology with sprints, dailies, reviews and retrospectives. The backend was built in Java with Spring Boot, with authentication and authorization implemented via Spring Security using JWT tokens, ensuring role-based access control. The system includes a dedicated attachments microservice responsible for file uploads and frontend-backend integration. Data persistence was done with MongoDB, and the React frontend with Tailwind CSS provides an interface for creating, editing, deleting and tracking task status.",
                        contributions: "I worked on backend development, creating REST endpoints for task and user creation, editing and deletion. I implemented the authentication layer and role-based access control using Spring Security and JWT, ensuring each user could only access features permitted by their role. I developed the attachments microservice, responsible for file uploads and integration with the rest of the system. I also contributed to task management features, status updates and progress tracking, keeping the code organized and integrated with the frontend.",
                        hardSkills: "Backend development in Java with Spring Boot, security configuration and stateless authentication with Spring Security and JWT, role-based access control implementation, REST API creation for task and user CRUD, attachments upload microservice development, data persistence with MongoDB, integration between Java backend and React frontend via REST API consumption.",
                        softSkills: "Improved collaborative skills working integrated with the team in agile methodology, always proactive to solve impediments. I developed greater technical communication ability when discussing security architecture decisions with the team, and strengthened my attention to detail when implementing access control, where small configuration mistakes can lead to significant security flaws."
                    },
                    {
                        id: "envirosense",
                        title: "EnviroSense",
                        subtitle: "Weather Station Monitoring Platform with IoT",
                        description: "Complete real-time meteorological monitoring system with IoT integration via MQTT, dual database (MongoDB + PostgreSQL), automatic alerts and dashboard with dynamic charts.",
                        partner: "Tecsus",
                        period: "2026-1",
                        role: "Backend / Full-Stack Developer",
                        mediaType: "logo",
                        media: [],
                        technologies: [
                            { name: "React", color: "#61DAFB" },
                            { name: "Node.js", color: "#339933" },
                            { name: "Express", color: "#374151" },
                            { name: "PostgreSQL", color: "#336791" },
                            { name: "MongoDB", color: "#4DB33D" },
                            { name: "Python", color: "#3776AB" },
                            { name: "MQTT", color: "#660066" },
                            { name: "JWT", color: "#D63AFF" },
                            { name: "Bootstrap", color: "#7952B3" },
                            { name: "Chart.js", color: "#FF6384" }
                        ],
                        longDescription: "EnviroSense is a complete web platform for weather station monitoring developed in partnership with Tecsus. The system integrates IoT devices via MQTT protocol, where Python simulators publish real-time meteorological data to a public MQTT broker. Data flows through a dual database pipeline: first stored temporarily in MongoDB Atlas (cloud), then automatically transferred to PostgreSQL via a transfer service running every 10 seconds, resolving station and parameter relationships and applying calibration factors. The React frontend displays dashboards with dynamic charts per station and parameter, real-time measurements, and an automatic alert system that escalates severity to critical when values exceed configured limits.",
                        contributions: "I developed the entire system architecture end-to-end. In the backend, I implemented the MongoDB to PostgreSQL transfer service with automatic id_estacao and id_parametro resolution via JOIN, partial parameter name search for custom name compatibility, and automatic alert verification after each measurement inserted. I fixed the complete JWT authentication flow, the station model to correctly save uid, and created the migration system to fix existing databases without data loss. In the frontend, I separated the Dashboard history from real-time measurements, implemented the /medicoes/historico route with ROW_NUMBER() to ensure all stations appear regardless of data volume, added valor_min and valor_max fields to alerts, and developed the automatic warning system that detects extreme values and displays emoji messages in the Alerts tab with 10-second auto-removal.",
                        hardSkills: "Node.js and Express for REST API with JWT authentication. PostgreSQL with advanced queries using DISTINCT ON, ROW_NUMBER() OVER PARTITION BY and complex JOINs. MongoDB Atlas with Mongoose for temporary IoT measurement storage. Python with Paho-MQTT for simulators and data receptor. React with hooks (useState, useEffect, useRef) for reactive interface. Chart.js for dynamic time series charts. MQTT protocol for real-time IoT communication. Bootstrap 5 for responsive UI. Bcrypt for password hashing and JWT for stateless authentication.",
                        softSkills: "Sharp analytical ability to diagnose complex data flow problems in distributed systems, such as identifying the root cause in station uid blocking the entire measurement chain. Persistence and systematic reasoning to debug inconsistencies between multiple simultaneously running services. Precise technical communication to describe and incrementally solve problems. Proactivity to anticipate scalability issues, such as fixed LIMIT preventing new stations from appearing on the Dashboard."
                    },
                    {
                        id: "smartfarm",
                        title: "SmartFarm",
                        subtitle: "Smart Greenhouse Monitoring System",
                        description: "System developed for smart greenhouse monitoring, where data from the greenhouse is stored and analyzed in real time.",
                        partner: "FATEC + Team I9",
                        period: "3rd Semester - 2024",
                        role: "Scrum Master & Backend / Full-Stack Developer",
                        mediaType: "video",
                        media: [
                            "/smart_farm_1.gif"
                        ],
                        technologies: [
                            { name: "HTML5", color: "#e34c26" },
                            { name: "CSS3", color: "#1572b6" },
                            { name: "JavaScript", color: "#f7df1e" },
                            { name: "Flask", color: "#000000" },
                            { name: "Python", color: "#3776ab" }
                        ],
                        longDescription: "This project was developed in partnership with FATEC and team I9, using Scrum agile methodology to simulate a real development environment. The system was created to monitor smart greenhouses through the collection, storage and analysis of environmental data. I implemented real-time data processing features, interactive dashboards and filter systems. The backend was developed in Flask with Python, managing all business logic and data persistence. On the frontend, I used pure JavaScript to create dynamic visualizations and advanced filters. As our first project at Fatec, we faced challenges with API organization and team integration, but it was a fundamental learning experience.",
                        contributions: "As Scrum Master, I was responsible for team organization, conducting agile ceremonies and removing impediments. In development, I worked on both frontend and backend, creating the sensor data processing architecture, implementing API routes for inter-system communication, and developing the graphical interface with dynamic charts and filter systems for historical data analysis. I also implemented authentication and data validation features.",
                        hardSkills: "Responsive interface development with HTML5 and CSS3, advanced DOM manipulation and asynchronous requests with JavaScript, REST API creation with Flask, data modeling and persistence, data processing in Python, dynamic chart implementation with JavaScript libraries, advanced filter systems and validations on both frontend and backend.",
                        softSkills: "Leadership as Scrum Master coordinating a team in agile methodology, conflict management and communication facilitation between members, task organization and prioritization in sprints, teamwork in an initial learning environment, adaptability to technical and organizational challenges, proactivity in problem solving and taking on responsibilities from the beginning of the course."
                    },
                    {
                        id: "invsort",
                        title: "Inv.Sort",
                        subtitle: "Inventory Management System",
                        description: "Web application for business inventory management with data analysis, product control and advanced reporting.",
                        partner: "FATEC",
                        period: "2nd Semester - 2024",
                        role: "Backend / Full-Stack Developer",
                        mediaType: "carousel",
                        media: [
                            "/inv_sort1.png"
                        ],
                        technologies: [
                            { name: "React", color: "#61dafb" },
                            { name: "Tailwind CSS", color: "#06b6d4" },
                            { name: "Express.js", color: "#000000" },
                            { name: "Prisma ORM", color: "#2d3748" },
                            { name: "Axios", color: "#5a29e4" }
                        ],
                        longDescription: "System developed to simulate a real agile development environment, creating a web application capable of storing, analyzing and managing inventory data for a fictional company. The system offers complete control over inventory, allowing detailed product registration with multiple attributes, category organization, management of inbound and outbound movements, and complete history of operations. I implemented dashboards with data visualization through charts, dynamic tables with filters and sorting, forms with robust validation, and complete integration between frontend and backend. The project used React with Tailwind CSS on the frontend and Express.js with Prisma ORM on the backend. Despite the technical results achieved, there were some challenges with team integration and alignment, as well as lack of care in some aspects of the final presentation.",
                        contributions: "I acted as a full stack developer responsible for creating both the interface and the business logic of the application. On the frontend, I developed a modern and fully responsive interface using React and Tailwind CSS, creating reusable components such as management dashboard with informational cards, dynamic tables with filter, sorting and pagination features, complex forms with real-time validation, and modals for specific actions. On the backend, I worked with Express.js and Prisma ORM to create REST routes, implement the data access layer, manage transactions and ensure business validations. I also contributed to the integration between layers through Axios for HTTP requests.",
                        hardSkills: "Building dynamic and responsive interfaces with React using hooks (useState, useEffect, useContext) and efficient componentization, modern and utility-first styling with Tailwind CSS, REST API integration using Axios for asynchronous HTTP requests, route and middleware development with Express.js, data modeling and manipulation with Prisma ORM, validations on both frontend and backend, dynamic filter and data sorting implementation, application state management.",
                        softSkills: "Persistence and determination to overcome technical and organizational challenges, teamwork ability even in difficult contexts, autonomous time and priority management to maintain deliveries on schedule, flexibility to adapt to requirement changes during sprints, effective communication for expectation alignment, proactivity in identifying and solving problems before they become critical impediments, resilience in the face of team integration difficulties."
                    },
                    {
                        id: "gridsight",
                        title: "GridSight",
                        subtitle: "Radio Frequency Coverage Planning for Sensor Networks in Power Distribution Systems",
                        description: "Platform that places the fewest radio gateways using the existing power grid infrastructure, with real BDGD/ANEEL data, SRTM terrain and an interactive map.",
                        partner: "Tecsys",
                        period: "2026-2",
                        role: "Full-Stack Developer, Flutter & Spring Boot",
                        mediaType: "banner",
                        media: [
                            "/gridsight.png"
                        ],
                        technologies: [
                            { name: "Flutter", color: "#02569B" },
                            { name: "Dart", color: "#0175C2" },
                            { name: "Java", color: "#f89820" },
                            { name: "Spring Boot", color: "#6DB33F" },
                            { name: "MySQL", color: "#4479A1" },
                            { name: "Python", color: "#3776AB" },
                            { name: "OpenStreetMap", color: "#5A9E4B" },
                            { name: "QGIS", color: "#589632" },
                            { name: "Git / GitHub", color: "#24292f" }
                        ],
                        longDescription: "GridSight was developed by the The Wolf team at Fatec São José dos Campos in partnership with Tecsys, which is also the project's client. The challenge was to place the fewest possible radio gateways, using poles, substations and switches that already exist on the power grid, to cover the monitoring sensors of a region. We import real data from BDGD, published by ANEEL, per distribution company, and a greedy algorithm picks the candidate sites that cover most of the assets. The calculation takes terrain into account (SRTM), because a hill between the gateway and the asset breaks the link even within range. The Flutter frontend shows an interactive map with assets, candidates, gateways, heat map, redundancy and colors per distribution company, and also runs on Android phones. The Spring Boot backend with MySQL stores the scenarios, which can be compared side by side and exported to PDF.",
                        contributions: "I worked as a full-stack developer. On the backend, I worked on terrain: the server now downloads the SRTM elevation maps by itself, with no manually copied files, and I reduced the optimization wait. I also removed credentials from the code, using environment variables. In Python, I wrote the script that downloads BDGD JSON files and turns them into a MySQL database. On the Flutter frontend, I fixed the heat map, completed the map with all assets and candidates, with colors per distribution company, and made the company name appear when tapping each point. I created the charts that simulate terrain height and radio range, the button to delete saved results on the Indicators page, and the PDF export of almost every document in the app. I also built the Android app, installed by cable, and organized the code on the team's GitHub.",
                        hardSkills: "Mobile and web development with Flutter and Dart, interactive maps with flutter_map and OpenStreetMap, charts with fl_chart and PDF generation. Java backend with Spring Boot and REST API, modeling and persistence in MySQL. Geographic data handling (BDGD/ANEEL and QGIS) and data loading with Python. Terrain analysis with SRTM data and radio coverage calculation, greedy optimization algorithm and version control with Git and GitHub.",
                        softSkills: "Because this was individual work, I developed a lot of autonomy and self-management: I planned the deliveries, set the priorities and led the project from start to finish, without depending on anyone to unblock a stage. I taught myself technologies that were new to me, such as Flutter, SRTM terrain data and the ANEEL geographic database, which strengthened my ability to study independently. I worked under a short deadline and learned to decide what to deliver first and what to leave for later. I exercised resilience and persistence when debugging problems that crossed several services at once, such as the database, backend, app and phone connection, and to keep calm and logical until I found the cause. I developed attention to detail and responsibility for security, by removing passwords from the code and from GitHub. I improved my technical communication by explaining the work to our partner Tecsys and by documenting the project with a README, slides and PDF reports. I also used my critical thinking, inherited from philosophy, to question every result of the map and the algorithm before accepting it as correct, and I adapted to changes of direction, such as replacing manual terrain files with automatic download."
                    }

                ]
            },
            contact: {
                title: "Let's Build Something Together",
                subtitle: "I'm always open to discussing new opportunities and interesting projects",
                name: "Name",
                email: "Email",
                subject: "Subject",
                message: "Message",
                send: "Send Message",
                contactInfo: "Contact Information",
                location: "Location",
                info: {
                    location: "Caçapava, SP - Brazil",
                    email: "cjdintrieri@gmail.com"
                }
            }
        }
    };

    const t = translations[currentLang];

    // Typewriter effect
    useEffect(() => {
        const texts = t.hero.typewriterTexts;
        const currentText = texts[currentTextIndex];
        let currentChar = 0;

        const typeWriter = () => {
            if (currentChar <= currentText.length) {
                setTypewriterText(currentText.slice(0, currentChar));
                currentChar++;
                setTimeout(typeWriter, 80);
            } else {
                setTimeout(() => {
                    setCurrentTextIndex((prev) => (prev + 1) % texts.length);
                }, 2000);
            }
        };

        setTypewriterText('');
        const timer = setTimeout(typeWriter, 500);
        return () => clearTimeout(timer);
    }, [currentTextIndex, currentLang]);

    // Intersection Observer
    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleSections(prev => new Set([...prev, entry.target.id]));
                    }
                });
            },
            { threshold: 0.1 }
        );

        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => observerRef.current?.observe(section));

        return () => observerRef.current?.disconnect();
    }, []);

    // Skills Data
    const NIVEIS = {
        basico:        { label: 'Básico',        color: '#94a3b8' },
        intermediario: { label: 'Intermediário',  color: '#818cf8' },
        avancado:      { label: 'Avançado',       color: '#a855f7' },
        especialista:  { label: 'Especialista',   color: '#ec4899' },
    };

    const skillsData = [
        {
            category: 'Frontend', skills: [
                { name: 'HTML5',      nivel: 'avancado',      icon: '🌐' },
                { name: 'CSS3',       nivel: 'avancado',      icon: '🎨' },
                { name: 'JavaScript', nivel: 'avancado',      icon: '⚡' },
                { name: 'TypeScript', nivel: 'intermediario', icon: '📝' },
                { name: 'React',      nivel: 'avancado',      icon: '⚛️' },
                { name: 'Bootstrap',  nivel: 'avancado',      icon: '🎯' }
            ]
        },
        {
            category: 'Backend', skills: [
                { name: 'Python',     nivel: 'avancado',      icon: '🐍' },
                { name: 'Node.js',    nivel: 'avancado',      icon: '🟢' },
                { name: 'Express',    nivel: 'avancado',      icon: '🚂' },
                { name: 'Java',       nivel: 'avancado',      icon: '☕' },
                { name: 'Spring Boot',nivel: 'avancado',      icon: '🍃' },
                { name: 'REST APIs',  nivel: 'avancado',      icon: '🔌' }
            ]
        },
        {
            category: 'Database', skills: [
                { name: 'MySQL',      nivel: 'avancado',      icon: '🗄️' },
                { name: 'PostgreSQL', nivel: 'avancado',      icon: '🐘' },
                { name: 'MongoDB',    nivel: 'intermediario', icon: '🍃' }
            ]
        },
        {
            category: 'DevOps', skills: [
                { name: 'Docker',     nivel: 'intermediario', icon: '🐳' },
                { name: 'Linux',      nivel: 'avancado',      icon: '🐧' },
                { name: 'AWS',        nivel: 'basico',        icon: '☁️' },
                { name: 'Git',        nivel: 'avancado',      icon: '📚' }
            ]
        }
    ];

    // Logo EnviroSense — imagem real do lobo
    const EnviroSenseLogo = () => (
        <div className="w-full h-full flex items-center justify-center" style={{ background: '#1a4731' }}>
            <img
                src="/lobo.png"
                alt="EnviroSense Logo"
                className="h-full w-full object-cover"
            />
        </div>
    );

    // Logo do Leão
    const LionLogo = () => (
        <div className="flex items-center justify-center my-12">
            <div className="relative">
                <svg width="120" height="120" viewBox="0 0 120 120" className="drop-shadow-2xl">
                    <defs>
                        <radialGradient id="lionGradient" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="rgba(147, 51, 234, 0.2)" />
                            <stop offset="100%" stopColor="rgba(236, 72, 153, 0.2)" />
                        </radialGradient>
                        <linearGradient id="maneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fbbf24" />
                            <stop offset="50%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                    </defs>
                    <circle cx="60" cy="60" r="55" fill="url(#lionGradient)" stroke="url(#lionGradient)" strokeWidth="2" />
                    <path d="M60 15 C45 15, 30 25, 25 40 C20 35, 15 40, 18 50 C10 45, 5 55, 12 65 C5 65, 8 75, 18 75 C15 85, 25 95, 40 90 C45 100, 55 95, 60 85 C65 95, 75 100, 80 90 C95 95, 105 85, 102 75 C112 75, 115 65, 108 65 C115 55, 110 45, 102 50 C105 40, 100 35, 95 40 C90 25, 75 15, 60 15" fill="url(#maneGradient)" />
                    <circle cx="60" cy="55" r="18" fill="#fbbf24" />
                    <ellipse cx="48" cy="45" rx="6" ry="8" fill="#f59e0b" />
                    <ellipse cx="72" cy="45" rx="6" ry="8" fill="#f59e0b" />
                    <circle cx="54" cy="52" r="2.5" fill="#1f2937" />
                    <circle cx="66" cy="52" r="2.5" fill="#1f2937" />
                    <circle cx="54.5" cy="51.5" r="0.8" fill="white" />
                    <circle cx="66.5" cy="51.5" r="0.8" fill="white" />
                    <path d="M60 58 L57 62 L63 62 Z" fill="#d97706" />
                    <path d="M60 62 Q55 66 50 64" stroke="#d97706" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <path d="M60 62 Q65 66 70 64" stroke="#d97706" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <line x1="35" y1="58" x2="45" y2="60" stroke="#d97706" strokeWidth="1" />
                    <line x1="35" y1="62" x2="45" y2="62" stroke="#d97706" strokeWidth="1" />
                    <line x1="75" y1="60" x2="85" y2="58" stroke="#d97706" strokeWidth="1" />
                    <line x1="75" y1="62" x2="85" y2="62" stroke="#d97706" strokeWidth="1" />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                        style={{ fontFamily: 'Brush Script MT, cursive' }}>
                        Carlos Intrieri
                    </div>
                </div>
            </div>
        </div>
    );

    // Componente do Carrossel de Imagens
    const ImageCarousel = ({ images, projectId }) => {
        const currentIndex = currentImageIndex[projectId] || 0;

        const nextImage = () => {
            setCurrentImageIndex(prev => ({
                ...prev,
                [projectId]: (currentIndex + 1) % images.length
            }));
        };

        const prevImage = () => {
            setCurrentImageIndex(prev => ({
                ...prev,
                [projectId]: currentIndex === 0 ? images.length - 1 : currentIndex - 1
            }));
        };

        if (images.length === 1) {
            return (
                <img
                    src={images[0]}
                    alt={`${projectId} preview`}
                    className="w-full h-full object-cover"
                />
            );
        }

        return (
            <div className="relative w-full h-full">
                <img
                    src={images[currentIndex]}
                    alt={`${projectId} preview ${currentIndex + 1}`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                />

                <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                    </svg>
                </button>

                <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
                    </svg>
                </button>

                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentImageIndex(prev => ({ ...prev, [projectId]: index }))}
                            className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? 'bg-white' : 'bg-white/50'}`}
                        />
                    ))}
                </div>
            </div>
        );
    };

    // Componente de Vídeo/GIF
    const VideoPlayer = ({ src, alt }) => (
        <div className="w-full h-full">
            <img src={src} alt={alt} className="w-full h-full object-cover" />
        </div>
    );

    return (
        <div className={`min-h-screen transition-all duration-300 ${isDarkTheme
            ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white'
            : 'bg-gradient-to-br from-gray-50 via-purple-50 to-gray-50 text-gray-900'
            }`}>

            {/* Navigation */}
            <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isDarkTheme ? 'bg-black/20 backdrop-blur-lg' : 'bg-white/20 backdrop-blur-lg'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                CI
                            </div>
                            <div className="hidden md:flex space-x-6">
                                {Object.entries(t.nav).map(([key, value]) => (
                                    <a
                                        key={key}
                                        href={`#${key}`}
                                        className={`hover:text-purple-400 transition-colors duration-200 text-sm font-medium ${!isDarkTheme ? 'text-purple-700' : ''}`}
                                    >
                                        {value}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setCurrentLang(currentLang === 'pt' ? 'en' : 'pt')}
                                className="px-3 py-1 rounded-full bg-purple-600 hover:bg-purple-700 transition-colors text-sm text-white"
                            >
                                {currentLang === 'pt' ? '🇧🇷 PT' : '🇺🇸 EN'}
                            </button>
                            <button
                                onClick={() => setIsDarkTheme(!isDarkTheme)}
                                className="p-2 rounded-full bg-purple-600 hover:bg-purple-700 transition-colors"
                            >
                                {isDarkTheme ? '☀️' : '🌙'}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="mb-8">
                        <p className={`text-lg mb-4 ${isDarkTheme ? 'text-purple-300' : 'text-purple-600'}`}>
                            {t.hero.greeting}
                        </p>
                        <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
                            {t.hero.name}
                        </h1>
                        <div className="text-2xl md:text-3xl mb-6 h-16 flex items-center justify-center">
                            <span className={`border-r-2 border-purple-400 pr-1 ${isDarkTheme ? '' : 'text-purple-700'}`}>
                                {typewriterText}
                            </span>
                        </div>
                        <p className={`text-xl mb-8 max-w-2xl mx-auto ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                            {t.hero.subtitle}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-semibold text-white"
                        >
                            {t.hero.cta}
                        </a>
                        <a
                            href="#projects"
                            className={`px-8 py-3 border-2 border-purple-600 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:scale-105 font-semibold ${isDarkTheme ? 'text-white' : 'text-purple-700'}`}
                        >
                            {currentLang === 'pt' ? 'Ver Projetos' : 'View Projects'}
                        </a>
                    </div>

                    <LionLogo />

                    {/* Redes Sociais */}
                    <div className="mt-8 flex justify-center space-x-6">
                        <a href="https://github.com/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-gray-800 transition-all duration-300 transform hover:scale-110">
                            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </a>
                        <a href="https://linkedin.com/in/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110">
                            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </a>
                        <a href="https://instagram.com/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110">
                            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </a>
                        <a href="https://facebook.com/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all duration-300 transform hover:scale-110">
                            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* About Section - COM SUA FOTO */}
            <section id="about" className={`py-20 px-4 ${isDarkTheme ? 'bg-gray-800/50' : 'bg-white/50'}`}>
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-center lg:text-left">
                            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                {t.about.title}
                            </h2>
                            <p className={`text-lg leading-relaxed ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                {t.about.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                {[
                                    { title: t.about.passion, desc: t.about.passionDesc, icon: '🎯' },
                                    { title: t.about.philosophy, desc: t.about.philosophyDesc, icon: '🧠' },
                                    { title: t.about.wine, desc: t.about.wineDesc, icon: '🍷' },
                                    { title: t.about.music, desc: t.about.musicDesc, icon: '🎵' }
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className={`p-6 rounded-xl ${isDarkTheme ? 'bg-gray-700/50' : 'bg-white/70'} hover:transform hover:scale-105 transition-all duration-300`}
                                    >
                                        <div className="text-3xl mb-3">{item.icon}</div>
                                        <h3 className="text-lg font-semibold mb-2 text-purple-400">{item.title}</h3>
                                        <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative w-full max-w-md mx-auto">
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transform rotate-3 blur-xl opacity-50"></div>
                                <div className="relative rounded-full overflow-hidden shadow-2xl border-4 border-purple-400">
                                    <img
                                        src="/carlos_photo.png"
                                        alt="Carlos Intrieri"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {t.skills.title}
                    </h2>

                    <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
                        {skillsData.map((category, categoryIndex) => (
                            <div
                                key={categoryIndex}
                                className={`p-6 rounded-xl ${isDarkTheme ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-sm`}
                            >
                                <h3 className="text-xl font-bold mb-6 text-purple-400 text-center">
                                    {category.category}
                                </h3>
                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => {
                                        const n = NIVEIS[skill.nivel] || NIVEIS.intermediario;
                                        const dots = { basico: 1, intermediario: 2, avancado: 3, especialista: 4 };
                                        const filled = dots[skill.nivel] || 2;
                                        return (
                                        <div key={skillIndex} className="flex items-center justify-between py-2"
                                            style={{ borderBottom: '1px solid rgba(168,85,247,0.1)' }}>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-base">{skill.icon}</span>
                                                <span className={`text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>{skill.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex gap-1">
                                                    {[1,2,3,4].map(i => (
                                                        <div key={i} className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                                                            style={{
                                                                background: i <= filled
                                                                    ? `linear-gradient(135deg, #a855f7, ${n.color})`
                                                                    : isDarkTheme ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                                                                boxShadow: i <= filled ? `0 0 6px ${n.color}88` : 'none',
                                                                transform: i <= filled ? 'scale(1.1)' : 'scale(1)'
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-xs font-semibold w-24 text-right" style={{ color: n.color }}>{n.label}</span>
                                            </div>
                                        </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className={`py-20 px-4 ${isDarkTheme ? 'bg-gray-800/50' : 'bg-white/50'}`}>
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {t.experience.title}
                    </h2>

                    <div className="relative">
                        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-pink-400"></div>

                        <div className="space-y-12">
                            {t.experience.experiences.map((exp, index) => (
                                <div key={index} className="relative flex items-start space-x-6">
                                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                                        <div className="w-3 h-3 bg-white rounded-full"></div>
                                    </div>
                                    <div className={`flex-1 p-6 rounded-xl ${isDarkTheme ? 'bg-gray-700/50' : 'bg-white/70'} hover:transform hover:scale-105 transition-all duration-300`}>
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-purple-400">{exp.role}</h3>
                                                <p className={`text-lg font-medium ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{exp.company}</p>
                                            </div>
                                            <span className={`text-sm mt-2 md:mt-0 ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>{exp.period}</span>
                                        </div>
                                        <p className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section - CARDS EXPANDIDOS (SEM MODAL) */}
            <section id="projects" className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {t.projects.title}
                    </h2>

                    <div className="space-y-12">
                        {t.projects.projects.map((project) => (
                            <div
                                key={project.id}
                                className={`rounded-xl overflow-hidden ${isDarkTheme ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-sm shadow-xl`}
                            >
                                {/* Header com Imagem ou Logo */}
                                <div className="h-64 relative overflow-hidden">
                                    {project.mediaType === 'logo' ? (
                                        <EnviroSenseLogo />
                                    ) : project.mediaType === 'banner' ? (
                                        <div className="w-full h-full flex items-center justify-center" style={{ background: '#06182c' }}>
                                            <img src={project.media[0]} alt={project.title} className="h-full w-full object-contain" />
                                        </div>
                                    ) : project.mediaType === 'video' ? (
                                        <VideoPlayer src={project.media[0]} alt={project.title} />
                                    ) : (
                                        <ImageCarousel images={project.media} projectId={project.id} />
                                    )}
                                    {project.mediaType !== 'logo' && project.mediaType !== 'banner' && (
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                                            <div>
                                                <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                                                <p className="text-purple-300">{project.subtitle}</p>
                                            </div>
                                        </div>
                                    )}
                                    {project.mediaType === 'logo' && (
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                                            <h3 className="text-3xl font-bold text-white mb-1 text-center">{project.title}</h3>
                                            <p className="text-green-300 text-sm text-center">{project.subtitle}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Conteúdo Completo */}
                                <div className="p-8 space-y-6">
                                    {project.mediaType === 'banner' && (
                                        <div>
                                            <h3 className="text-3xl font-bold text-purple-400 mb-2">{project.title}</h3>
                                            <p className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}>{project.subtitle}</p>
                                        </div>
                                    )}
                                    {/* Info Grid */}
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700/50' : 'bg-white/70'}`}>
                                            <div className="text-sm text-purple-400 font-semibold mb-1">🏢 {t.projects.partner}</div>
                                            <div className="font-bold">{project.partner}</div>
                                        </div>
                                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700/50' : 'bg-white/70'}`}>
                                            <div className="text-sm text-purple-400 font-semibold mb-1">📅 {t.projects.period}</div>
                                            <div className="font-bold">{project.period}</div>
                                        </div>
                                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700/50' : 'bg-white/70'}`}>
                                            <div className="text-sm text-purple-400 font-semibold mb-1">👨‍💻 {t.projects.role}</div>
                                            <div className="font-bold">{project.role}</div>
                                        </div>
                                    </div>

                                    {/* Technologies */}
                                    <div>
                                        <h4 className="text-xl font-bold text-purple-400 mb-3">🛠️ {t.projects.technologies}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech.name}
                                                    className="px-3 py-1 rounded-full text-sm font-medium text-white"
                                                    style={{ backgroundColor: tech.color }}
                                                >
                                                    {tech.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Long Description */}
                                    <div>
                                        <h4 className="text-2xl font-bold text-purple-400 mb-3">{t.projects.description}</h4>
                                        <p className={`leading-relaxed ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            {project.longDescription}
                                        </p>
                                    </div>

                                    {/* Contributions */}
                                    <div className={`p-6 rounded-lg ${isDarkTheme ? 'bg-purple-900/20' : 'bg-purple-50'}`}>
                                        <h4 className="text-2xl font-bold text-purple-400 mb-3">{t.projects.contributions}</h4>
                                        <p className={`leading-relaxed ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            {project.contributions}
                                        </p>
                                    </div>

                                    {/* Skills Grid */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className={`p-6 rounded-lg ${isDarkTheme ? 'bg-blue-900/20' : 'bg-blue-50'}`}>
                                            <h4 className="text-xl font-bold text-blue-400 mb-3 flex items-center">
                                                <span className="mr-2">💻</span> {t.projects.hardSkills}
                                            </h4>
                                            <p className={`leading-relaxed ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                                {project.hardSkills}
                                            </p>
                                        </div>
                                        <div className={`p-6 rounded-lg ${isDarkTheme ? 'bg-pink-900/20' : 'bg-pink-50'}`}>
                                            <h4 className="text-xl font-bold text-pink-400 mb-3 flex items-center">
                                                <span className="mr-2">🤝</span> {t.projects.softSkills}
                                            </h4>
                                            <p className={`leading-relaxed ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                                {project.softSkills}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Botão Ver Código */}
                                    <div className="flex justify-center pt-6">
                                        <a
                                            href={
                                                project.id === 'envirosense' ? 'https://github.com/lone-wolf-fatec/EnviroSense/' :
                                                project.id === 'sidequest' ? 'https://github.com/Syntax-Fatec-SJC' :
                                                    project.id === 'gridsight' ? 'https://github.com/the-wolf-fatec/GridSight' :
                                                    project.id === 'smartfarm' ? 'https://github.com/carlosintrieri/DSM1-SmartFarm-Primeira-API' :
                                                        'https://github.com/carlosintrieri/DSM2-inv.sort-Segunda-API'
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 text-white flex items-center gap-3 shadow-lg"
                                        >
                                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                            </svg>
                                            {t.projects.viewCode}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className={`py-20 px-4 ${isDarkTheme ? 'bg-gray-800/50' : 'bg-white/50'}`}>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            {t.contact.title}
                        </h2>
                        <p className={`text-lg ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>{t.contact.subtitle}</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <div className="space-y-6 text-center">
                            <h3 className="text-2xl font-bold text-purple-400 mb-6">{t.contact.contactInfo}</h3>

                            <div className="space-y-6 flex flex-col items-center">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                                        <span className="text-xl">📍</span>
                                    </div>
                                    <div className="text-left">
                                        <h4 className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{t.contact.location}</h4>
                                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>{t.contact.info.location}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                                        <span className="text-xl">📧</span>
                                    </div>
                                    <div className="text-left">
                                        <h4 className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>Email</h4>
                                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>{t.contact.info.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 text-center">
                                <h4 className={`font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                                    {currentLang === 'pt' ? 'Redes Sociais' : 'Social Networks'}
                                </h4>
                                <div className="flex justify-center space-x-4">
                                    <a href="https://github.com/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                                        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                    </a>
                                    <a href="https://linkedin.com/in/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                                        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </a>
                                    <a href="https://instagram.com/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-colors">
                                        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                        </svg>
                                    </a>
                                    <a href="https://facebook.com/carlosintrieri" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                                        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <form
                            className="space-y-6"
                            onSubmit={(e) => {
                                e.preventDefault();
                                setFormStatus('sending');

                                // Usando EmailJS
                                const form = e.target;
                                const templateParams = {
                                    from_name: form.name.value,
                                    from_email: form.email.value,
                                    subject: form.subject.value,
                                    message: form.message.value,
                                    to_email: 'cjdintrieri@gmail.com'
                                };

                                // Enviar via EmailJS
                                fetch('https://api.emailjs.com/api/v1.0/email/send', {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                        service_id: 'service_portfolio',
                                        template_id: 'template_portfolio',
                                        user_id: 'YOUR_PUBLIC_KEY',
                                        template_params: templateParams
                                    })
                                })
                                    .then(() => {
                                        setFormStatus('success');
                                        form.reset();
                                        setTimeout(() => setFormStatus(''), 5000);
                                    })
                                    .catch(() => {
                                        setFormStatus('error');
                                        setTimeout(() => setFormStatus(''), 5000);
                                    });
                            }}
                        >
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{t.contact.name}</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className={`w-full px-4 py-3 rounded-lg ${isDarkTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors`}
                                        placeholder={t.contact.name}
                                    />
                                </div>
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{t.contact.email}</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className={`w-full px-4 py-3 rounded-lg ${isDarkTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors`}
                                        placeholder={t.contact.email}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{t.contact.subject}</label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    className={`w-full px-4 py-3 rounded-lg ${isDarkTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors`}
                                    placeholder={t.contact.subject}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{t.contact.message}</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="6"
                                    className={`w-full px-4 py-3 rounded-lg ${isDarkTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} border focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none`}
                                    placeholder={t.contact.message}
                                ></textarea>
                            </div>

                            {formStatus === 'success' && (
                                <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center">
                                    ✅ {currentLang === 'pt' ? 'Mensagem enviada com sucesso!' : 'Message sent successfully!'}
                                </div>
                            )}

                            {formStatus === 'error' && (
                                <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-center">
                                    ❌ {currentLang === 'pt' ? 'Erro ao enviar. Tente novamente.' : 'Error sending. Try again.'}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={formStatus === 'sending'}
                                className="w-full px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {formStatus === 'sending'
                                    ? (currentLang === 'pt' ? '📧 Enviando...' : '📧 Sending...')
                                    : `📨 ${t.contact.send}`
                                }
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className={`py-8 px-4 ${isDarkTheme ? 'bg-black/50' : 'bg-gray-900/50'} text-center`}>
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <p className="text-gray-400">
                                © 2025 Carlos Intrieri. {currentLang === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}
                            </p>
                        </div>
                        <div className="flex space-x-6">
                            <a href="#home" className="text-gray-400 hover:text-purple-400 transition-colors">Home</a>
                            <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors">
                                {currentLang === 'pt' ? 'Sobre' : 'About'}
                            </a>
                            <a href="#projects" className="text-gray-400 hover:text-purple-400 transition-colors">
                                {currentLang === 'pt' ? 'Projetos' : 'Projects'}
                            </a>
                            <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors">
                                {currentLang === 'pt' ? 'Contato' : 'Contact'}
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Portfolio;