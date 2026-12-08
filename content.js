const GH = "https://github.com/groovaloo/";
const LINKEDIN = "https://www.linkedin.com/in/nunosimoesdacunha";

const PROJECTS = [
  { id: "balcao-mcp", stack: ["MCP", "guardrails", "Python"],
    pt: ["Assistente de IA com travões no código", "Um assistente que usa ferramentas através de um servidor MCP, com um portal fictício para demonstrar. As alterações sensíveis só acontecem com a aprovação de uma pessoa, mesmo que apareçam instruções escondidas. Inclui uma avaliação de cinco modelos em 20 cenários."],
    en: ["AI assistant with guardrails in code", "An assistant that uses tools through an MCP server, with a fictional portal to demonstrate it. Sensitive changes only happen when a person approves them, even if hidden instructions show up. Includes an evaluation of five models on 20 scenarios."] },
  { id: "trataki-mcp", stack: ["MCP", "Playwright", "Python"],
    pt: ["Portais públicos para um assistente de IA", "Servidor MCP com cerca de 80 ferramentas em 15 módulos, para um assistente consultar os dados da própria pessoa em sites do Estado. Só leitura, o login é sempre feito pela pessoa, sessões cifradas e pagamentos bloqueados no código. Nasceu dentro do meu assistente pessoal e separei-o para ser um produto autónomo, que quero levar ao mercado."],
    en: ["Public-service websites for an AI assistant", "MCP server with about 80 tools in 15 modules, so an assistant can read a person's own data on Portuguese public-service websites. Read-only, the person always logs in, encrypted sessions and payments blocked in code. It started inside my personal assistant; I split it out as a standalone product I intend to bring to market."] },
  { id: "carreira-rag", stack: ["RAG", "LangGraph", "FastAPI"],
    pt: ["Perguntas a documentos, com fontes", "Pesquisa em documentos com base de dados vetorial e um modelo local, respostas com indicação da fonte, avaliação da pesquisa e um agente LangGraph. Com Docker e testes."],
    en: ["Questions over documents, with sources", "Document search with a vector database and a local model, answers that cite their source, retrieval evaluation and a LangGraph agent. With Docker and tests."] },
  { id: "reaper-agent", stack: ["MCP", "Agents SDK", "Lua"],
    pt: ["Um agente de IA no estúdio de som", "Agente que opera o programa de áudio REAPER ao vivo, sobre o servidor de código aberto Reaper-MCP. As minhas extensões carregam amostras por código, detetam instrumentos que se tapam e simulam como a música soa noutros sistemas."],
    en: ["An AI agent in the audio studio", "An agent that operates the REAPER audio workstation live, built on the open-source Reaper-MCP server. My extensions load samples by code, detect instruments masking each other and simulate how a mix sounds on other systems."] },
  { id: "blackbridge", stack: ["MCP", "Lua", "ffmpeg"],
    pt: ["IA a controlar o DaVinci Resolve", "Comando da versão gratuita do DaVinci Resolve por um agente de IA, com 71 comandos e um mapa de 233 funções da API. Adaptado e ampliado a partir de projetos de código aberto."],
    en: ["AI control of DaVinci Resolve", "An AI agent drives the free edition of DaVinci Resolve, with 71 commands and a map of 233 API methods. Adapted and extended from open-source projects."] },
  { id: "mecano-ia", stack: ["Telegram", "MCP", "n8n"],
    pt: ["Secretária virtual para oficinas", "Um produto pensado para o mercado. Atende clientes de oficinas automóveis no Telegram, com voz, servidor MCP e automação em n8n, e foi testado numa oficina-piloto. Para o levar a mais oficinas procurei financiamento, incluindo europeu, entrevistei colaboradores, construí uma área de vendas onde cada um via o que ia ganhar e apresentei uma proposta de licença a um grupo do setor automóvel. Continua em desenvolvimento, aberto a parcerias."],
    en: ["Virtual receptionist for car workshops", "A product built for the market. It answers car workshop customers on Telegram, with voice, an MCP server and n8n automation, and was tested in a pilot workshop. To take it to more workshops I looked for funding, including European, interviewed collaborators, built a sales area where each one could see what they would earn, and submitted a licence proposal to an automotive group. Still in development, open to partnerships."] },
  { id: "carreira-rag-mcp", stack: ["TypeScript", "MCP", "npm"],
    pt: ["Servidor MCP publicado no npm", "Servidor MCP e ferramenta de linha de comandos em TypeScript, para usar a pesquisa em documentos a partir de um assistente de IA."],
    en: ["MCP server published on npm", "MCP server and command-line tool in TypeScript, to use the document search from an AI assistant."] },
  { id: "MMECO", stack: ["Rust", "Substrate"],
    pt: ["Protótipo de blockchain", "Blockchain experimental em Substrate com três módulos próprios: reputação, projetos e votações. O nó compila e produz blocos numa rede de desenvolvimento; 18 testes automáticos."],
    en: ["Blockchain prototype", "Experimental blockchain in Substrate with three custom pallets: reputation, projects and governance. The node builds and produces blocks on a development chain; 18 automated tests."] },
];

const TEXT = {
  pt: {
    other: "EN", otherLabel: "Switch to English", menu: "Menu", close: "Fechar", code: "Ver o código no GitHub",
    nav: { projects: "Projetos", about: "Sobre mim", skills: "Competências", contact: "Contacto" },
    intro: "Construo agentes de inteligência artificial que usam ferramentas a sério, com testes e com uma pessoa a aprovar o que é sensível.",
    about: [
      "Hoje construo agentes de inteligência artificial e automações: ligo modelos a ferramentas reais, ponho travões no que é sensível e testo antes de dizer que funciona.",
      "Grande parte da minha vida foi a chefiar pessoas, em áreas muito diferentes. Isso ensinou-me a dar instruções claras, a escolher quem faz cada tarefa, a verificar o resultado e a decidir. É assim que hoje trabalho com modelos de inteligência artificial.",
      "Antes disso tive lojas de informática, fiz websites e manuais técnicos, dirigi um parque de campismo e um hotel, e comecei na Imprensa Nacional-Casa da Moeda.",
      "O fio que liga tudo é a informática: programo desde os 14 anos e em todos os trabalhos acabei por pôr o computador a fazer o que se fazia à mão.",
      "Trabalho bem sozinho e à distância, a partir da região de Óbidos.",
    ],
    skills: [
      ["Agentes de IA", "MCP, RAG, LangGraph, OpenAI Agents SDK."],
      ["Programação e automação", "Python, TypeScript, JavaScript, SQL, FastAPI, Playwright, n8n, Docker, testes automáticos."],
      ["Web", "HTML, CSS, JavaScript, PHP, MySQL, WordPress, cPanel."],
      ["Gestão e decisão", "Orientar modelos e agentes de IA (instruções, escolha do modelo por tarefa e custo, verificação), planeamento, controlo de qualidade, chefia de equipas."],
    ],
    contact: "Procuro um contrato de trabalho remoto, no fuso da Europa. Fala comigo pelo LinkedIn.",
  },
  en: {
    other: "PT", otherLabel: "Mudar para português", menu: "Menu", close: "Close", code: "See the code on GitHub",
    nav: { projects: "Projects", about: "About me", skills: "Skills", contact: "Contact" },
    intro: "I build AI agents that work with real tools, with tests and a person approving anything sensitive.",
    about: [
      "Today I build AI agents and automations: I connect models to real tools, put brakes on anything sensitive and test before saying it works.",
      "I have spent a large part of my life leading people, in very different fields. It taught me to give clear instructions, choose who does each task, check the result and decide. That is how I work with AI models today.",
      "Before that I ran computer shops, made websites and technical manuals, directed a campsite and a hotel, and started out at Portugal's national mint.",
      "The thread through all of it is computing: I have been programming since I was 14, and in every job I ended up making the computer do what was being done by hand.",
      "I work well on my own and remotely, from the Óbidos area in Portugal.",
    ],
    skills: [
      ["AI agents", "MCP, RAG, LangGraph, OpenAI Agents SDK."],
      ["Programming and automation", "Python, TypeScript, JavaScript, SQL, FastAPI, Playwright, n8n, Docker, automated tests."],
      ["Web", "HTML, CSS, JavaScript, PHP, MySQL, WordPress, cPanel."],
      ["Management and decisions", "Directing AI models and agents (instructions, model choice by task and cost, verification), planning, quality control, team leadership."],
    ],
    contact: "I am looking for a remote employment contract in European time zones. Reach me on LinkedIn.",
  },
};
