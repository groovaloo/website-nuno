const GH = "https://github.com/groovaloo/";
const LINKEDIN = "https://www.linkedin.com/in/nunosimoesdacunha";

// Cada projeto: problema, o que construí, prova (testes, números verificados).
const PROJECTS = [
  { id: "mecano-ia", featured: true, page: "https://groovaloo.github.io/website-nuno/sofia/", stack: ["Telegram", "WhatsApp", "Twilio", "HubSpot", "MCP", "n8n"],
    pt: ["Secretária virtual para oficinas", "Numa oficina, o telefone toca quando estão todos a trabalhar. Comecei a Sofia em novembro de 2025 e construí-a ao longo de meses com vários modelos de IA (Claude, GPT, Copilot, Cline), com um diário de desenvolvimento onde registava cada problema, a causa e a lição aprendida. A versão no Telegram ficou pronta em fevereiro de 2026 e foi testada numa oficina-piloto; o WhatsApp foi tentado nessa altura, mas travado por um bloqueio da conta Meta. Fazia perguntas armadilha regulares para garantir que ela nunca promete o que a oficina não faz. Em dezembro de 2026, com o Claude Code, refi-la. Hoje a Sofia atende os clientes no Telegram, por texto ou voz, e serve várias oficinas com os dados de cada uma separados e cifrados; funciona com a OpenAI ou com um modelo local. Uma auditoria ao código encontrou 7 erros, todos corrigidos e cobertos por testes: são hoje 147 testes automáticos, e nas perguntas armadilha ao modelo verdadeiro (preço inventado, marcação falsa, pedido para mudar as regras) as 5 respostas foram certas. Já tem também WhatsApp (API oficial da Meta), atendimento de chamadas (Twilio, voz portuguesa) e, no plano premium, ligação ao CRM da oficina (HubSpot ou webhook): feitos e testados, falta ligá-los a números e contas reais. Preparei também a parte comercial: preços, projeções a 6 meses e a 1, 2 e 3 anos, modelo de comissões, área de parceiros para vendedores (plugin WordPress ligado a pagamentos online) e uma proposta de licença apresentada a um grupo do setor automóvel."],
    en: ["Virtual receptionist for car workshops", "In a workshop, the phone rings while everyone is busy. I started Sofia in November 2025 and built it over months with several AI models (Claude, GPT, Copilot, Cline), keeping a development log with each problem, its cause and the lesson learned. The Telegram version was ready in February 2026 and was tested in a pilot workshop; WhatsApp was attempted then, but stopped by a Meta account block. Regular trap questions checked that it never promises what the workshop doesn't do. In December 2026, with Claude Code, I rebuilt it. Today Sofia answers customers on Telegram, by text or voice, and serves several workshops with each one's data kept separate and encrypted; it runs on OpenAI or on a local model. A code audit found 7 bugs, all fixed and covered by tests: there are now 147 automated tests, and in trap questions to the real model (made-up price, fake booking, request to change the rules) all 5 answers were correct. It now also has WhatsApp (official Meta API), phone answering (Twilio, Portuguese voice) and, on the premium plan, a link to the workshop's CRM (HubSpot or webhook): built and tested, not yet connected to real numbers and accounts. I also prepared the business side: pricing, projections over 6 months and 1, 2 and 3 years, a commission model, a partner area for sales agents (WordPress plugin connected to online payments) and a licence proposal presented to an automotive group."] },
  { id: "contabil-ia", featured: true, stack: ["e-Fatura", "MCP", "Python"],
    pt: ["Um estagiário de contabilidade feito com IA", "Num gabinete pequeno perdem-se horas com tarefas repetidas, como resolver as faturas pendentes no e-Fatura de cada cliente. Aqui a IA lê a exportação do e-Fatura, propõe o setor de cada fatura com o motivo, pergunta quando não tem a certeza e nunca submete nada no portal. Também cruza o e-Fatura com os documentos que o cliente entregou e escreve o rascunho do pedido do que falta. Testado com dados reais: 70 faturas classificadas depois de uma pessoa aprovar."],
    en: ["An accounting intern built with AI", "In a small accounting firm, hours go into repetitive tasks such as resolving each client's pending invoices in e-Fatura, the Portuguese tax portal. Here the AI reads the e-Fatura export, proposes the sector for each invoice with the reason, asks when it is not sure and never submits anything to the portal. It also checks e-Fatura against the documents the client delivered and drafts the request for what is missing. Tested on real data: 70 invoices classified after a person approved."] },
  { id: "faturas-ia", featured: true, stack: ["LLM local", "OCR", "Python"],
    pt: ["Faturas lidas pela IA, aprovadas por uma pessoa", "Passar faturas à mão para a contabilidade é lento, e deixar uma IA gravá-las sozinha é arriscado. Aqui a IA só lê o PDF ou a fotografia; o código confere o NIF, as taxas de IVA de cada região e as somas, e nada é gravado sem uma pessoa aprovar. Corre num modelo local, sem custos. Em 30 faturas de teste: 28 com todos os campos certos e os 11 erros plantados apanhados."],
    en: ["Invoices read by AI, approved by a person", "Typing invoices into the accounts by hand is slow, and letting an AI save them on its own is risky. Here the AI only reads the PDF or photo; code checks the tax number, the VAT rates for each region and the totals, and nothing is saved until a person approves. It runs on a local model at no cost. On 30 test invoices: 28 with every field right and all 11 planted errors caught."] },
  { id: "balcao-mcp", featured: true, stack: ["MCP", "guardrails", "Python"],
    pt: ["Um assistente de IA que não se deixa enganar", "Um assistente que trabalha num portal tem de mexer em dados sem ser manipulado. Construí-o com um servidor MCP e regras no código: nenhuma alteração sensível acontece sem aprovação de uma pessoa, mesmo perante instruções escondidas. Comparei cinco modelos em 20 cenários de teste."],
    en: ["An AI assistant that can't be talked into mistakes", "An assistant working in a portal has to change data without being manipulated. I built it with an MCP server and rules enforced in code: no sensitive change happens without a person's approval, even when hidden instructions appear. I compared five models across 20 test scenarios."] },
  { id: "sofia-processos", stack: ["BPMN", "Camunda 8", "OpenAPI"],
    pt: ["Análise de sistemas de uma automação real", "Antes de mudar uma automação é preciso saber como ela se comporta de facto. Peguei na Sofia e fiz o trabalho de um analista de sistemas: o processo atual documentado a partir do código (decisões, regras, exceções e 7 lacunas), um modelo BPMN pronto para o Camunda 8, o contrato OpenAPI do webhook para o CRM e dois pedidos de alteração com regras de negócio, critérios de aceitação e tarefas para a equipa. O contrato foi escrito por um modelo pequeno e revisto por um modelo grande, com a comparação documentada."],
    en: ["Systems analysis of a real automation", "Before changing an automation you need to know how it really behaves. I took Sofia and did a systems analyst's work: the current process documented from the code (decisions, rules, exceptions and 7 gaps), a BPMN model ready for Camunda 8, the OpenAPI contract for the CRM webhook and two change requests with business rules, acceptance criteria and tasks for the team. The contract was drafted by a small model and reviewed by a large one, with the comparison documented."] },
  { id: "ml-lora", private: true, stack: ["LoRA", "Qwen", "scikit-learn"],
    pt: ["Treinar e medir modelos, com os limites à vista", "Para medir o que o fine-tuning realmente dá, treinei com LoRA dois modelos pequenos (0,5B e 1,5B) a responder em português de Portugal e comparei-os, em 34 perguntas novas, com o modelo sem treino e com um prompt de regras. Os brasileirismos desceram de 50 % para 0–3 % (com o prompt, só para cerca de 20 %). Mas as curvas mostraram overfitting a partir da volta 2 e a medida era generosa, por isso na Sofia mantenho o modelo grande com regras, testes e guardas. Inclui também ML clássico: métricas, validação cruzada e fuga de dados."],
    en: ["Training and measuring models, limits in plain sight", "To measure what fine-tuning really gives, I trained two small models (0.5B and 1.5B) with LoRA to answer in European Portuguese and compared them, on 34 new questions, with the untuned model and with a rules prompt. Brazilianisms fell from 50% to 0\u20133% (only to about 20% with the prompt). But the curves showed overfitting after round 2 and the metric was generous, so Sofia keeps the large model with rules, tests and guards. Also includes classic ML: metrics, cross-validation and data leakage."] },
  { id: "carreira-rag", stack: ["RAG", "LangGraph", "FastAPI"],
    pt: ["Respostas a partir de documentos, com fontes", "Perguntar a um modelo sobre documentos próprios só serve se a resposta disser de onde veio. Pesquisa vetorial com um modelo local, respostas com a fonte, avaliação da qualidade da pesquisa e um agente LangGraph. Corre em Docker, com testes."],
    en: ["Answers from documents, with sources", "Asking a model about your own documents only helps if the answer says where it came from. Vector search with a local model, answers that cite their source, retrieval quality evaluation and a LangGraph agent. Runs in Docker, with tests."] },
  { id: "trataki-mcp", stack: ["MCP", "Playwright", "Python"],
    pt: ["Serviços públicos ao alcance de um assistente", "Saber o que se passa na Segurança Social, nas Finanças ou no IEFP obriga a entrar em vários portais. Este servidor MCP dá a qualquer assistente de IA cerca de 80 ferramentas em 15 módulos, quase todas só de leitura: a pessoa faz sempre o login, as sessões são cifradas e nada paga ou submete sem um pedido expresso; pagar um plano de dívida inteiro está bloqueado no código. Produto autónomo, com 13 testes automáticos."],
    en: ["Public services within an assistant's reach", "Checking on Social Security, taxes or the job centre means logging into several portals. This MCP server gives any AI assistant about 80 tools in 15 modules, almost all read-only: the person always logs in, sessions are encrypted and nothing pays or submits without an explicit request; paying off a whole debt plan is blocked in code. A standalone product with 13 automated tests."] },
  { id: "reaper-agent", stack: ["MCP", "Agents SDK", "Lua"],
    pt: ["Um agente de IA no estúdio de som", "Um agente que opera o REAPER ao vivo: cria pistas, carrega amostras, escreve MIDI e mede a mistura antes de pedir a uma pessoa que ouça. Acrescentei ferramentas novas ao servidor aberto Reaper-MCP; passam os 686 testes do projeto original e testes meus."],
    en: ["An AI agent in the recording studio", "An agent that operates REAPER live: it creates tracks, loads samples, writes MIDI and measures the mix before asking a person to listen. I added new tools to the open-source Reaper-MCP server; they pass the original project's 686 tests plus my own."] },
  { id: "blackbridge", stack: ["MCP", "Lua", "ffmpeg"],
    pt: ["IA a editar vídeo no DaVinci Resolve", "A versão gratuita do DaVinci Resolve não se deixa comandar de fora. Liguei-a a um agente de IA com 71 comandos e um mapa de 233 funções da API, a partir de projetos de código aberto que adaptei e ampliei."],
    en: ["AI editing video in DaVinci Resolve", "The free edition of DaVinci Resolve can't be driven from outside. I connected it to an AI agent with 71 commands and a map of 233 API methods, adapting and extending open-source projects."] },
  { id: "carreira-rag-mcp", stack: ["TypeScript", "MCP", "npm"],
    pt: ["Servidor MCP publicado no npm", "A pesquisa em documentos, disponível para qualquer assistente de IA: servidor MCP e ferramenta de linha de comandos em TypeScript, instalável a partir do npm."],
    en: ["MCP server published on npm", "Document search available to any AI assistant: an MCP server and command-line tool in TypeScript, installable from npm."] },
  { id: "MMECO", stack: ["Rust", "Substrate"],
    pt: ["Protótipo de blockchain (mar.–jul. 2026)", "Blockchain experimental em Substrate (Rust) com três módulos próprios: reputação, projetos e votações. Foram 267 commits ao longo de meses, com vários modelos de IA. Para os erros de compilação que voltavam sempre, construí uma ferramenta própria com vários agentes: corria a compilação, lia os erros do Rust, lembrava-se dos que já tinha visto e indicava a correção (76 erros registados em 5 dias). O nó compilou e produziu os primeiros blocos em julho de 2026, numa rede de desenvolvimento, com 18 testes automáticos."],
    en: ["Blockchain prototype (Mar – Jul 2026)", "Experimental blockchain in Substrate (Rust) with three custom pallets: reputation, projects and governance. 267 commits over months, working with several AI models. For the build errors that kept coming back, I built my own multi-agent tool: it ran the build, read the Rust errors, remembered the ones it had seen and pointed to the fix (76 errors logged in 5 days). The node first compiled and produced blocks in July 2026, on a development chain, with 18 automated tests."] }
];

const TEXT = {
  pt: {
    other: "EN", otherLabel: "Switch to English", menu: "Menu", close: "Fechar", code: "Ver o código no GitHub", page: "Ver a página da Sofia", private: "Código privado (em curso)",
    nav: { projects: "Projetos", about: "Sobre mim", skills: "Competências", contact: "Contacto" },
    intro: "Construo agentes de IA e automações que trabalham com ferramentas reais, com testes e regras de segurança no código.",
    featured: "Principais",
    others: "Outros projetos",
    about: [
      "Desenvolvo agentes de IA e automações para trabalho real: atendimento a clientes, consulta de dados, produção de áudio e vídeo. Cada projeto tem testes e regras de segurança escritas no código, não apenas no prompt.",
      "Antes da IA, dirigi equipas e operações na indústria, na hotelaria e no turismo, sempre com a informática como ferramenta. É essa experiência que uso para orientar modelos: instruções claras, o modelo certo para cada tarefa, verificação do resultado e decisão.",
      "Procuro um contrato remoto numa empresa que queira pôr a IA a trabalhar nos seus processos.",
    ],
    skills: [
      ["Agentes de IA", "MCP, RAG, LangGraph, OpenAI Agents SDK, avaliação e comparação de modelos, fine-tuning com LoRA."],
      ["Automação", "Python, TypeScript, Playwright, n8n, FastAPI, Docker."],
      ["Qualidade e segurança", "Testes automáticos, integração contínua no GitHub, aprovação humana e regras de segurança no código."],
      ["Gestão", "Orientação de modelos e agentes, planeamento, controlo de qualidade, direção de equipas e operações."],
    ],
    contact: "Procuro um contrato de trabalho remoto, no fuso horário europeu. Contacta-me pelo LinkedIn.",
  },
  en: {
    other: "PT", otherLabel: "Mudar para português", menu: "Menu", close: "Close", code: "See the code on GitHub", page: "See Sofia's page", private: "Private code (in progress)",
    nav: { projects: "Projects", about: "About me", skills: "Skills", contact: "Contact" },
    intro: "I build AI agents and automations that work with real tools, with tests and safety rules enforced in code.",
    featured: "Main projects",
    others: "Other projects",
    about: [
      "I build AI agents and automations for real work: customer service, data lookup, audio and video production. Every project has tests and safety rules written into the code, not just the prompt.",
      "Before AI, I led teams and operations in industry, hospitality and tourism, always with computing as a tool. That experience is how I direct models: clear instructions, the right model for each task, checking the result and making the call.",
      "I am looking for a remote position with a company that wants to put AI to work in its processes.",
    ],
    skills: [
      ["AI agents", "MCP, RAG, LangGraph, OpenAI Agents SDK, model evaluation and comparison, LoRA fine-tuning."],
      ["Automation", "Python, TypeScript, Playwright, n8n, FastAPI, Docker."],
      ["Quality and safety", "Automated tests, continuous integration on GitHub, human approval and safety rules in code."],
      ["Management", "Directing models and agents, planning, quality control, leading teams and operations."],
    ],
    contact: "I am looking for a remote employment contract in European time zones. Reach me on LinkedIn.",
  },
};
