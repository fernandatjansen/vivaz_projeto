(function () {
  const { useMemo, useState } = React;
  const e = React.createElement;

  const navLinks = [
    { id: "solution", label: "Solução" },
    { id: "living", label: "Moradia" },
    { id: "how-it-works", label: "Como funciona" },
    { id: "dashboard-preview", label: "Dashboard" },
    { id: "simulacao", label: "Simulação", route: "simulacao" },
    { id: "interesse", label: "Validação", route: "interesse" }
  ];

  const initialProfile = {
    elderName: "",
    age: "",
    living: "sozinho",
    independence: "independente",
    concerns: [],
    monitoring: []
  };

  const concernOptions = ["quedas", "solidão", "medicamentos", "alimentação", "rotina", "privacidade"];
  const monitoringOptions = [
    "discreto sem câmeras",
    "sensores ambientais",
    "check-ins por assistente virtual",
    "contato humano recorrente"
  ];

  // Troque estes caminhos quando houver fotos/renders reais da unidade piloto Vivaz+.
  const visualAssets = {
    hero: "./assets/placeholders/hero-modular-living.png",
    modularHome: "./assets/placeholders/modular-private-home.png",
    community: "./assets/placeholders/wellbeing-community.png",
    technology: "./assets/placeholders/invisible-technology.png",
    familyDashboard: "./assets/placeholders/family-dashboard.png",
    privateSuite: "./assets/placeholders/private-suite.png",
    autonomousResident: "./assets/placeholders/autonomous-resident.png",
    discreetDetail: "./assets/placeholders/discreet-detail.png"
  };

  const painCards = [
    { title: "Medo de emergências não assistidas", text: "A família quer agir antes que uma queda, esquecimento ou mudança de rotina vire urgência." },
    { title: "Solidão e isolamento social", text: "Morar sozinho pode preservar autonomia, mas também aumentar silêncio, ansiedade e afastamento." },
    { title: "Rejeição ao modelo tradicional de asilo", text: "O idoso deseja dignidade, privacidade e poder de decisão, não uma rotina institucional." }
  ];

  const solutionCards = [
    {
      title: "Moradia modular privativa",
      text: "Unidades confortáveis, acessíveis e elegantes, pensadas para preservar independência e rotina.",
      image: visualAssets.modularHome,
      icon: "M"
    },
    {
      title: "Comunidade e pertencimento",
      text: "Áreas comuns, atividades e convivência para reduzir isolamento e fortalecer vínculos.",
      image: visualAssets.community,
      icon: "C"
    },
    {
      title: "Tecnologia invisível",
      text: "Sensores não invasivos, assistente virtual e IA para identificar padrões sem sensação de vigilância.",
      image: visualAssets.technology,
      icon: "I"
    },
    {
      title: "Família informada",
      text: "Dashboard com indicadores, alertas preventivos e relatórios de bem-estar para familiares.",
      image: visualAssets.familyDashboard,
      icon: "F"
    }
  ];

  const livingBenefits = [
    "Ambientes acessíveis sem aparência hospitalar",
    "Apoio sob demanda",
    "Atividades de convivência",
    "Monitoramento preventivo e não invasivo",
    "Privacidade como princípio de design"
  ];

  const galleryItems = [
    { title: "Fachada modular", description: "Arquitetura contemporânea pensada para acolher e integrar.", image: visualAssets.hero },
    { title: "Unidade privativa", description: "Espaço acessível e elegante para morar com rotina própria.", image: visualAssets.privateSuite },
    { title: "Convivência", description: "Áreas comuns que promovem vínculos e pertencimento.", image: visualAssets.community },
    { title: "Bem-estar e atividades", description: "Ambientes para autonomia, movimento e socialização.", image: visualAssets.autonomousResident },
    { title: "Tecnologia discreta", description: "Sensores integrados ao ambiente sem sensação de vigilância.", image: visualAssets.discreetDetail },
    { title: "Dashboard familiar", description: "Acompanhamento simples para quem cuida à distância.", image: visualAssets.familyDashboard }
  ];

  const journeySteps = [
    { title: "Entendemos o perfil do residente", text: "Rotina, autonomia, preocupações e preferências de cuidado.", icon: "1" },
    { title: "Personalizamos o nível de suporte", text: "Apoio sob medida, sem retirar protagonismo do residente.", icon: "2" },
    { title: "Monitoramos padrões com tecnologia discreta", text: "Sensores ambientais e IA sinalizam mudanças relevantes.", icon: "3" },
    { title: "Mantemos a família informada", text: "Dados simples, alertas preventivos e relatórios úteis.", icon: "4" }
  ];

  const techCards = [
    { title: "Detecção de padrões de rotina", text: "A IA observa tendências de sono, mobilidade, convivência e adesão à rotina." },
    { title: "Alertas preventivos de risco", text: "Mudanças sutis são sinalizadas para apoiar ação antecipada, sem alarmismo." },
    { title: "Recomendações personalizadas", text: "Sugestões de cuidado são calibradas pelo perfil e pela evolução do residente." }
  ];

  const strategicProofCards = [
    { title: "Para familiares", text: "Reduz ansiedade ao transformar sinais de rotina em informação clara e acionável." },
    { title: "Para residentes 60+", text: "Preserva autonomia, privacidade e pertencimento, sem linguagem hospitalar." },
    { title: "Para o negócio", text: "Testa intenção de contratação, percepção de confiança e utilidade do dashboard antes de investir em expansão física." }
  ];

  const successMetrics = [
    "Taxa de conversão visitante → lead",
    "Conclusão do simulador",
    "Nota média de confiança",
    "Utilidade percebida do dashboard",
    "Percepção de respeito à privacidade",
    "Intenção de conhecer a unidade piloto"
  ];

  const wellnessData = [82, 84, 88, 86, 89, 85, 86];
  const alerts = [
    "Mudança leve no padrão de sono detectada ontem.",
    "Baixa participação em atividades de convivência nos últimos 2 dias.",
    "Rotina de medicamentos concluída no horário em 6 dos últimos 7 dias."
  ];
  const recommendations = [
    "Reforçar check-in humano após noites com sono irregular.",
    "Convidar para atividade social de baixa intensidade nesta semana.",
    "Manter relatório semanal para familiar cuidador com foco em tendências."
  ];

  const experimentMetrics = {
    visitors: 120,
    started: 48,
    completed: 34,
    leads: 15,
    investment: 300,
    trustAverage: 4.3,
    dashboardAverage: 4.5,
    feedbacks: [
      "Gostei da ideia de acompanhar sem usar câmeras.",
      "Quero entender melhor o preço.",
      "O dashboard passa tranquilidade.",
      "Tenho receio sobre dados de saúde e privacidade."
    ]
  };

  function App() {
    const [route, setRoute] = useState("home");
    const [profile, setProfile] = useState(initialProfile);
    const [lead, setLead] = useState(null);
    const attention = useMemo(() => calculateAttention(profile), [profile]);

    const go = (next) => {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goSection = (sectionId) => {
      setRoute("home");
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    };

    return e(
      "div",
      { className: "min-h-screen bg-[#f8faf6]" },
      e(Navbar, { route, go, goSection }),
      e(
        "main",
        null,
        route === "home" && e(HomePage, { go, goSection }),
        route === "simulacao" && e(SimulatorSection, { profile, setProfile, go }),
        route === "resultado" && e(ResultSection, { profile, attention, go }),
        route === "dashboard" && e(DashboardSection, { go, fullPage: true }),
        route === "interesse" && e(LeadValidationSection, { lead, setLead, go }),
        route === "metricas" && e(ValidationMetricsSection, null)
      ),
      e(Footer, { goSection, go })
    );
  }

  function Navbar({ route, go, goSection }) {
    return e(
      "header",
      { className: "sticky top-0 z-30 border-b border-slate-900/10 bg-white/90 backdrop-blur-xl" },
      e(
        "div",
        { className: "mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8" },
        e(
          "button",
          { className: "flex items-center gap-3 text-left", onClick: () => go("home") },
          e("span", { className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-vivaz-ink text-base font-bold text-white shadow-sm" }, "V+"),
          e("span", null,
            e("strong", { className: "block text-lg tracking-tight" }, "Vivaz+"),
            e("span", { className: "text-xs font-medium text-slate-500" }, "Care Preview")
          )
        ),
        e("nav", { className: "flex gap-2 overflow-x-auto pb-1 lg:pb-0", "aria-label": "Navegação principal" },
          navLinks.map((item) =>
            e("button", {
              key: item.label,
              onClick: () => item.route ? go(item.route) : goSection(item.id),
              className: "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-vivaz-sage hover:text-vivaz-ink"
            }, item.label)
          )
        ),
        e("button", {
          onClick: () => go("simulacao"),
          className: "rounded-full bg-vivaz-ink px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#234441]"
        }, "Simular agora")
      )
    );
  }

  function HomePage({ go, goSection }) {
    return e(
      "div",
      null,
      e(HeroSection, { go, goSection }),
      e(StrategicProofSection, null),
      e(ProblemSection, null),
      e(SolutionSection, null),
      e(LivingExperienceSection, null),
      e(GallerySection, null),
      e(HowItWorksSection, { go }),
      e(InvisibleTechSection, null),
      e("section", { id: "dashboard-preview", className: "scroll-mt-28 bg-white" },
        e("div", { className: "mx-auto max-w-7xl px-4 py-16 md:px-8" },
          e(SectionHeading, {
            eyebrow: "Dashboard familiar",
            title: "Depois de conhecer a experiência da moradia, veja como a família acompanha o bem-estar.",
            text: "A camada digital da Vivaz+ traduz sinais de rotina em indicadores simples, alertas preventivos e recomendações de cuidado."
          }),
          e(ExperimentLogicPanel, null),
          e("div", { className: "mt-8" }, e(DashboardPreviewContent, null)),
          e("div", { className: "mt-8 flex justify-end" }, e(PrimaryButton, { onClick: () => go("dashboard") }, "Abrir dashboard completo"))
        )
      ),
      e(FinalCTA, { go })
    );
  }

  function StrategicProofSection() {
    return e(
      "section",
      { className: "border-y border-slate-900/10 bg-white" },
      e("div", { className: "mx-auto grid max-w-7xl gap-5 px-4 py-8 md:grid-cols-3 md:px-8" },
        strategicProofCards.map((item) => e("article", { key: item.title, className: "rounded-3xl bg-[#fbfcfa] p-5" },
          e("p", { className: "text-sm font-bold uppercase tracking-[0.16em] text-vivaz-teal" }, item.title),
          e("p", { className: "mt-3 text-sm leading-6 text-slate-600" }, item.text)
        ))
      )
    );
  }

  function HeroSection({ go, goSection }) {
    return e(
      "section",
      { className: "hero-vignette overflow-hidden" },
      e("div", { className: "mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl gap-10 px-4 py-12 md:grid-cols-[0.9fr_1.1fr] md:items-center md:px-8 md:py-16" },
        e("div", { className: "flex flex-col justify-center" },
          e("div", { className: "mb-6 flex flex-wrap gap-2" },
            ["Tecnologia invisível", "Cuidado preventivo", "Arquitetura modular", "Dashboard familiar"].map((badge) => e(Badge, { key: badge }, badge))
          ),
          e("h1", { className: "max-w-4xl text-4xl font-bold leading-[1.04] tracking-tight text-vivaz-ink md:text-6xl" }, "Mais que moradia, um ecossistema de bem-viver para a longevidade."),
          e("p", { className: "mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl" }, "A Vivaz+ combina moradia assistida modular, cuidado humanizado e inteligência artificial para oferecer autonomia, segurança e tranquilidade para idosos e suas famílias."),
          e("div", { className: "mt-8 flex flex-col gap-3 sm:flex-row" },
            e(PrimaryButton, { onClick: () => go("simulacao") }, "Simular cuidado para meu familiar"),
            e(SecondaryButton, { onClick: () => goSection("living") }, "Conhecer a experiência Vivaz+")
          ),
          e("div", { className: "mt-10 grid gap-3 sm:grid-cols-3" },
            e(MiniStat, { label: "Privacidade", value: "sem câmeras" }),
            e(MiniStat, { label: "Cuidado", value: "preventivo" }),
            e(MiniStat, { label: "Família", value: "informada" })
          )
        ),
        e("div", { className: "relative" },
          e("div", { className: "image-frame rounded-[2rem] border border-white p-3 shadow-premium" },
            e(VisualImage, { src: visualAssets.hero, alt: "Condomínio sênior modular moderno Vivaz+" })
          ),
          e("div", { className: "glass-panel absolute bottom-5 left-5 max-w-sm rounded-2xl border border-white/80 p-5 shadow-soft" },
            e("p", { className: "text-xs font-bold uppercase tracking-[0.18em] text-vivaz-teal" }, "Senior Living + IA Care"),
            e("p", { className: "mt-2 text-sm leading-6 text-slate-700" }, "Uma experiência pensada para envelhecer com liberdade, pertencimento e apoio discreto.")
          )
        )
      )
    );
  }

  function ProblemSection() {
    return e(
      "section",
      { className: "bg-white" },
      e("div", { className: "mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:px-8" },
        e("div", null,
          e(SectionHeading, {
            eyebrow: "O dilema das famílias",
            title: "Cuidar de quem envelhece não deveria significar escolher entre segurança e liberdade.",
            text: "Muitas famílias vivem ansiedade com pais idosos morando sozinhos, enquanto os idosos temem perder autonomia, privacidade e poder de decisão. A Vivaz+ nasce para resolver esse dilema."
          }),
          e("div", { className: "mt-8 rounded-3xl bg-vivaz-ink p-6 text-white shadow-soft" },
            e("p", { className: "text-sm font-semibold uppercase tracking-[0.18em] text-vivaz-mint" }, "A resposta Vivaz+"),
            e("div", { className: "mt-5 grid gap-3 sm:grid-cols-2" },
              ["Moradia assistida moderna", "Tecnologia discreta", "Comunidade ativa", "Cuidado preventivo"].map((item) =>
                e("div", { key: item, className: "rounded-2xl bg-white/10 p-4 text-sm font-semibold" }, item)
              )
            )
          )
        ),
        e("div", { className: "grid gap-4 md:grid-cols-3 lg:grid-cols-1" },
          painCards.map((card) => e(InfoCard, { key: card.title, title: card.title, text: card.text }))
        )
      )
    );
  }

  function SolutionSection() {
    return e(
      "section",
      { id: "solution", className: "scroll-mt-28 mx-auto max-w-7xl px-4 py-16 md:px-8" },
      e(SectionHeading, {
        eyebrow: "A solução Vivaz+",
        title: "Uma proposta integrada de moradia, cuidado e inteligência preventiva.",
        text: "A Vivaz+ combina hospitality, arquitetura modular, comunidade e IA Care para criar uma alternativa moderna ao envelhecimento isolado ou institucionalizado. O diferencial está em unir experiência residencial, dados comportamentais e relação de confiança com a família."
      }),
      e("div", { className: "mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4" },
        solutionCards.map((item) => e(SolutionCard, { key: item.title, item }))
      )
    );
  }

  function LivingExperienceSection() {
    return e(
      "section",
      { id: "living", className: "scroll-mt-28 bg-vivaz-cream/70" },
      e("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8" },
        e("div", { className: "image-frame rounded-[2rem] border border-white p-3 shadow-premium" },
          e(VisualImage, { src: visualAssets.autonomousResident, alt: "Pessoa 60+ vivendo com autonomia na Vivaz+" })
        ),
        e("div", null,
          e(SectionHeading, {
            eyebrow: "Experiência da moradia",
            title: "Uma rotina com autonomia, conforto e cuidado discreto.",
            text: "Na Vivaz+, o residente mantém sua liberdade, sua privacidade e seu protagonismo. A tecnologia atua em segundo plano, apoiando a equipe de cuidado e mantendo a família informada apenas quando necessário."
          }),
          e("div", { className: "mt-7 grid gap-3" },
            livingBenefits.map((item) => e("div", { key: item, className: "flex items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-sm" },
              e("span", { className: "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-vivaz-mint text-sm font-bold text-vivaz-teal" }, "+"),
              e("p", { className: "text-sm font-semibold leading-6 text-slate-700" }, item)
            ))
          )
        )
      )
    );
  }

  function GallerySection() {
    return e(
      "section",
      { className: "mx-auto max-w-7xl px-4 py-16 md:px-8" },
      e(SectionHeading, {
        eyebrow: "Visita conceitual",
        title: "Conheça a unidade piloto Vivaz+",
        text: "Os blocos abaixo são placeholders premium e estão prontos para substituição por imagens reais, renders arquitetônicos ou materiais produzidos no Canva."
      }),
      e("div", { className: "mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3" },
        galleryItems.map((item) => e("figure", { key: item.title, className: "group overflow-hidden rounded-3xl border border-slate-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium" },
          e("div", { className: "h-60 overflow-hidden bg-vivaz-sage" }, e(VisualImage, { src: item.image, alt: item.title })),
          e("figcaption", { className: "p-5" },
            e("h3", { className: "font-bold" }, item.title),
            e("p", { className: "mt-2 text-sm leading-6 text-slate-600" }, item.description)
          )
        ))
      )
    );
  }

  function HowItWorksSection({ go }) {
    return e(
      "section",
      { id: "how-it-works", className: "scroll-mt-28 bg-vivaz-ink text-white" },
      e("div", { className: "mx-auto max-w-7xl px-4 py-16 md:px-8" },
        e("div", { className: "grid gap-10 lg:grid-cols-[0.75fr_1.25fr]" },
          e("div", null,
            e("span", { className: "rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-vivaz-mint" }, "Como funciona"),
            e("h2", { className: "mt-5 text-3xl font-bold leading-tight md:text-5xl" }, "Como a Vivaz+ transforma cuidado em tranquilidade."),
            e("p", { className: "mt-4 leading-7 text-white/70" }, "A jornada combina avaliação, personalização, tecnologia discreta e comunicação clara para reduzir incerteza sem retirar autonomia.")
          ),
          e("div", { className: "grid gap-4 md:grid-cols-2" },
            journeySteps.map((step) => e("article", { key: step.title, className: "rounded-3xl border border-white/12 bg-white/10 p-6" },
              e("span", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-white font-bold text-vivaz-ink" }, step.icon),
              e("h3", { className: "mt-5 text-lg font-bold" }, step.title),
              e("p", { className: "mt-2 text-sm leading-6 text-white/68" }, step.text)
            ))
          )
        ),
        e("div", { className: "mt-9 flex flex-col gap-3 sm:flex-row" },
          e(PrimaryButton, { onClick: () => go("simulacao"), inverted: true }, "Simular cuidado agora"),
          e(SecondaryButton, { onClick: () => go("dashboard"), dark: true }, "Ver dashboard familiar")
        )
      )
    );
  }

  function InvisibleTechSection() {
    return e(
      "section",
      { className: "bg-white" },
      e("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8" },
        e("div", null,
          e(SectionHeading, {
            eyebrow: "IA Care",
            title: "IA a serviço do cuidado, não da vigilância.",
            text: "A inteligência artificial da Vivaz+ não substitui o cuidado humano. Ela amplia a capacidade de prevenção, identifica mudanças sutis de rotina e apoia decisões mais rápidas e seguras."
          }),
          e("p", { className: "mt-6 rounded-3xl bg-vivaz-cream p-6 text-xl font-bold leading-8 text-vivaz-ink" }, "Mais prevenção. Menos invasão. Mais tranquilidade para todos.")
        ),
        e("div", { className: "grid gap-4" },
          techCards.map((card) => e(InfoCard, { key: card.title, title: card.title, text: card.text }))
        )
      )
    );
  }

  function ExperimentLogicPanel() {
    return e("article", { className: "mt-8 rounded-[2rem] border border-slate-900/10 bg-white p-6 shadow-soft" },
      e("div", { className: "grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start" },
        e("div", null,
          e("p", { className: "text-sm font-bold uppercase tracking-[0.16em] text-vivaz-teal" }, "Lógica de validação"),
          e("h3", { className: "mt-3 text-2xl font-bold tracking-tight" }, "O protótipo mede confiança antes de medir escala."),
          e("p", { className: "mt-3 text-sm leading-6 text-slate-600" }, "A jornada testa se familiares entendem a proposta, confiam no monitoramento não invasivo e demonstram intenção de conhecer uma unidade piloto.")
        ),
        e("div", { className: "grid gap-3 sm:grid-cols-2" },
          successMetrics.map((metric) => e("div", { key: metric, className: "rounded-2xl bg-vivaz-sage p-4 text-sm font-semibold text-slate-700" }, metric))
        )
      )
    );
  }

  function DashboardSection({ go, fullPage }) {
    return e(
      "section",
      { className: fullPage ? "mx-auto max-w-7xl px-4 py-10 md:px-8" : "" },
      fullPage && e("div", { className: "mb-8 rounded-3xl border border-slate-900/10 bg-vivaz-cream p-6" },
        e("p", { className: "max-w-4xl text-lg leading-8 text-slate-700" }, "Depois de conhecer a experiência da moradia, veja como a família acompanha o bem-estar do residente. Os dados abaixo são simulados para fins de prototipagem e validação.")
      ),
      fullPage && e(SectionHeading, {
        eyebrow: "Dashboard familiar",
        title: "Acompanhamento claro, sem sensação de vigilância.",
        text: "Indicadores simulados mostram tendências de bem-estar, rotina, mobilidade e convivência."
      }),
      e("div", { className: fullPage ? "mt-8" : "" }, e(DashboardPreviewContent, null)),
      fullPage && e("div", { className: "mt-8 flex justify-end" }, e(PrimaryButton, { onClick: () => go("interesse") }, "Avaliar proposta"))
    );
  }

  function DashboardPreviewContent() {
    return e(
      "div",
      null,
      e("div", { className: "grid gap-4 md:grid-cols-2 xl:grid-cols-6" },
        e(IndicatorCard, { label: "Bem-estar geral", value: "86%", detail: "estável", emphasis: true }),
        e(IndicatorCard, { label: "Rotina seguida", value: "92%", detail: "últimos 7 dias" }),
        e(IndicatorCard, { label: "Mobilidade", value: "estável", detail: "sem alteração relevante" }),
        e(IndicatorCard, { label: "Participação social", value: "3", detail: "atividades na semana" }),
        e(IndicatorCard, { label: "Risco preventivo", value: "moderado", detail: "observar sono" }),
        e(IndicatorCard, { label: "Último alerta", value: "sono", detail: "mudança leve detectada" })
      ),
      e("div", { className: "mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]" },
        e("article", { className: "rounded-3xl border border-slate-900/10 bg-white p-6 shadow-soft" },
          e("div", null,
            e("h2", { className: "text-xl font-bold" }, "Bem-estar nos últimos 7 dias"),
            e("p", { className: "mt-1 text-sm text-slate-500" }, "Dados simulados para demonstração")
          ),
          e("div", { className: "mt-8 flex h-72 items-end gap-3 rounded-3xl bg-vivaz-sage p-5" },
            wellnessData.map((item, index) => e("div", { key: index, className: "flex flex-1 flex-col items-center gap-2" },
              e("span", { className: "text-xs font-semibold text-slate-500" }, `${item}%`),
              e("span", { className: "chart-bar w-full rounded-t-2xl bg-vivaz-teal", style: { height: `${item * 2}px` } }),
              e("span", { className: "text-xs text-slate-500" }, ["S", "T", "Q", "Q", "S", "S", "D"][index])
            ))
          )
        ),
        e("aside", { className: "grid gap-6" },
          e(InfoPanel, { title: "Alertas inteligentes", items: alerts }),
          e(InfoPanel, { title: "Próximas recomendações", items: recommendations })
        )
      )
    );
  }

  function SimulatorSection({ profile, setProfile, go }) {
    const update = (key, value) => setProfile({ ...profile, [key]: value });
    const toggleList = (key, value) => {
      const current = profile[key];
      update(key, current.includes(value) ? current.filter((item) => item !== value) : current.concat(value));
    };
    const progress = calculateSimulatorProgress(profile);

    function submit(event) {
      event.preventDefault();
      go("resultado");
    }

    return e(
      "section",
      { id: "simulacao", className: "mx-auto max-w-6xl px-4 py-10 md:px-8" },
      e(SectionHeading, {
        eyebrow: "Simulação",
        title: "Simule o nível de cuidado ideal para seu familiar.",
        text: "Responda algumas perguntas e veja uma recomendação inicial baseada no perfil do residente. Para a validação, esta etapa mede clareza da proposta, confiança no cuidado preventivo e intenção de avançar para uma unidade piloto."
      }),
      e("div", { className: "mt-8 rounded-3xl border border-slate-900/10 bg-white p-5 shadow-premium md:p-8" },
        e("div", { className: "mb-8" },
          e("div", { className: "flex items-center justify-between text-sm font-semibold text-slate-600" },
            e("span", null, "Progresso da simulação"),
            e("span", null, `${progress}%`)
          ),
          e("div", { className: "mt-3 h-3 rounded-full bg-vivaz-sage" },
            e("div", { className: "h-3 rounded-full bg-vivaz-teal transition-all", style: { width: `${progress}%` } })
          )
        ),
        e("form", { onSubmit: submit, className: "grid gap-5" },
          e("div", { className: "grid gap-5 md:grid-cols-2" },
            e(FormCard, null, e(TextField, { label: "Nome do familiar idoso", value: profile.elderName, onChange: (value) => update("elderName", value), placeholder: "Ex.: Dona Helena" })),
            e(FormCard, null, e(TextField, { label: "Idade", type: "number", value: profile.age, onChange: (value) => update("age", value), placeholder: "Ex.: 78" }))
          ),
          e("div", { className: "grid gap-5 md:grid-cols-2" },
            e(FormCard, null, e(SelectField, {
              label: "Com quem mora",
              value: profile.living,
              onChange: (value) => update("living", value),
              options: [["sozinho", "Mora sozinho"], ["conjuge", "Mora com cônjuge"], ["familia", "Mora com família"]]
            })),
            e(FormCard, null, e(SelectField, {
              label: "Nível de independência",
              value: profile.independence,
              onChange: (value) => update("independence", value),
              options: [["independente", "Independente"], ["semi-independente", "Semi-independente"], ["apoio diario", "Precisa de apoio diário"]]
            }))
          ),
          e(FormCard, null, e(CheckGroup, { label: "Principais preocupações", options: concernOptions, selected: profile.concerns, onToggle: (value) => toggleList("concerns", value) })),
          e(FormCard, null, e(CheckGroup, { label: "Preferência de monitoramento", options: monitoringOptions, selected: profile.monitoring, onToggle: (value) => toggleList("monitoring", value) })),
          e("div", { className: "flex flex-col items-start justify-between gap-4 rounded-3xl bg-vivaz-cream p-5 md:flex-row md:items-center" },
            e("p", { className: "text-sm leading-6 text-slate-600" }, "Resultado demonstrativo para fins de prototipagem e validação. A regra é simples, mas representa o tipo de raciocínio que a IA Care poderia evoluir com dados reais."),
            e(PrimaryButton, { type: "submit" }, "Gerar plano Vivaz+")
          )
        )
      )
    );
  }

  function ResultSection({ profile, attention, go }) {
    const elderName = profile.elderName || "seu familiar";
    return e(
      "section",
      { className: "mx-auto max-w-6xl px-4 py-10 md:px-8" },
      e(SectionHeading, {
        eyebrow: "Relatório IA simulado",
        title: "Uma recomendação inicial para orientar a conversa de cuidado.",
        text: "O relatório abaixo usa regras simples e dados mockados para demonstrar como a IA Vivaz+ poderia apoiar decisões preventivas."
      }),
      e("div", { className: "mt-8 grid gap-6 lg:grid-cols-[1fr_0.72fr]" },
        e("article", { className: "rounded-3xl border border-slate-900/10 bg-white p-6 shadow-premium md:p-8" },
          e("div", { className: "flex flex-col gap-4 md:flex-row md:items-start md:justify-between" },
            e("div", null,
              e("p", { className: "text-sm font-bold uppercase tracking-[0.18em] text-vivaz-teal" }, "Plano recomendado"),
              e("h2", { className: "mt-2 text-3xl font-bold" }, "Vivaz+ Autonomia Monitorada")
            ),
            e(AttentionBadge, { level: attention.level })
          ),
          e("div", { className: "mt-8 grid gap-4 md:grid-cols-3" },
            e(ProfileChip, { label: "Residente", value: elderName }),
            e(ProfileChip, { label: "Idade", value: profile.age ? `${profile.age} anos` : "Não informada" }),
            e(ProfileChip, { label: "Moradia atual", value: formatLiving(profile.living) })
          ),
          e("div", { className: "mt-8 rounded-3xl bg-vivaz-sage p-5" },
            e("h3", { className: "font-bold" }, "Resumo do perfil"),
            e("p", { className: "mt-2 leading-7 text-slate-700" }, `${elderName} tem perfil ${profile.independence}. As principais preocupações indicadas foram ${profile.concerns.length ? profile.concerns.join(", ") : "não informadas"}. A preferência de monitoramento aponta para ${profile.monitoring.length ? profile.monitoring.join(", ") : "abordagem discreta e gradual"}.`)
          ),
          e("div", { className: "mt-8" },
            e("h3", { className: "font-bold" }, "Principais recomendações"),
            e("div", { className: "mt-4 grid gap-3 md:grid-cols-2" },
              ["Sensores não invasivos de rotina e mobilidade", "Lembretes de medicamentos", "Relatório semanal para familiares", "Atividades de convivência para reduzir isolamento"].map((item) =>
                e("div", { key: item, className: "rounded-2xl border border-slate-900/10 bg-white p-4 text-sm font-semibold text-slate-700" }, e("span", { className: "text-vivaz-teal" }, "+ "), item)
              )
            )
          )
        ),
        e("aside", { className: "rounded-3xl bg-vivaz-ink p-6 text-white shadow-premium md:p-8" },
          e("p", { className: "text-sm uppercase tracking-[0.18em] text-white/55" }, "Nível de atenção"),
          e("strong", { className: "mt-3 block text-5xl capitalize" }, attention.level),
          e("p", { className: "mt-4 leading-7 text-white/72" }, attention.reason),
          e("div", { className: "mt-8 rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/78" }, "Próximos passos: conhecer a experiência Vivaz+, avaliar preferências do residente e validar interesse da família cuidadora."),
          e("div", { className: "mt-8 grid gap-3" },
            e(PrimaryButton, { onClick: () => go("dashboard"), inverted: true }, "Ver dashboard familiar"),
            e(SecondaryButton, { onClick: () => go("interesse"), dark: true }, "Registrar interesse")
          )
        )
      )
    );
  }

  function LeadValidationSection({ lead, setLead, go }) {
    const [form, setForm] = useState({
      name: "",
      email: "",
      phone: "",
      relation: "",
      mainConcern: "",
      pilotInterest: "sim",
      feedback: "",
      clarity: 4,
      trust: 4,
      dashboard: 5,
      privacy: 4,
      intent: 4
    });
    const update = (key, value) => setForm({ ...form, [key]: value });

    function submit(event) {
      event.preventDefault();
      setLead(form);
    }

    if (lead) {
      const average = ((Number(lead.clarity) + Number(lead.trust) + Number(lead.dashboard) + Number(lead.privacy) + Number(lead.intent)) / 5).toFixed(1);
      return e("section", { className: "mx-auto max-w-5xl px-4 py-10 md:px-8" },
        e("div", { className: "rounded-[2rem] bg-white p-8 shadow-premium" },
          e("span", { className: "rounded-full bg-vivaz-mint px-4 py-2 text-sm font-bold text-vivaz-teal" }, "Interesse registrado"),
          e("h1", { className: "mt-5 text-3xl font-bold" }, "Obrigada! Seu interesse foi registrado."),
          e("p", { className: "mt-3 leading-7 text-slate-600" }, "Este feedback ajuda a validar a próxima geração de moradia sênior no Brasil: mais humana, segura, inteligente e respeitosa com a privacidade."),
          e("div", { className: "mt-8 grid gap-4 md:grid-cols-4" },
            e(MiniStat, { label: "Sua média", value: average }),
            e(MiniStat, { label: "Leads simulados", value: "15" }),
            e(MiniStat, { label: "Conversão", value: `${conversionRate()}%` }),
            e(MiniStat, { label: "CAC estimado", value: "R$ 20" })
          ),
          e("div", { className: "mt-8 flex flex-col gap-3 sm:flex-row" },
            e(PrimaryButton, { onClick: () => go("metricas") }, "Ver métricas de validação"),
            e(SecondaryButton, { onClick: () => { setLead(null); go("home"); } }, "Voltar ao início")
          )
        )
      );
    }

    return e("section", { id: "interesse", className: "mx-auto max-w-6xl px-4 py-10 md:px-8" },
      e(SectionHeading, {
        eyebrow: "Validação de mercado",
        title: "Quer conhecer a unidade piloto Vivaz+?",
        text: "Estamos validando a proposta com familiares e pessoas interessadas em novas soluções de moradia sênior. Seu feedback nos ajuda a construir uma experiência mais humana, segura e eficiente."
      }),
      e("form", { onSubmit: submit, className: "mt-8 grid gap-5 rounded-[2rem] border border-slate-900/10 bg-white p-5 shadow-premium md:p-8" },
        e("div", { className: "grid gap-5 md:grid-cols-2" },
          e(TextField, { label: "Nome", value: form.name, onChange: (value) => update("name", value), placeholder: "Seu nome" }),
          e(TextField, { label: "E-mail", type: "email", value: form.email, onChange: (value) => update("email", value), placeholder: "voce@email.com" }),
          e(TextField, { label: "Telefone", value: form.phone, onChange: (value) => update("phone", value), placeholder: "(11) 99999-9999" }),
          e(TextField, { label: "Relação com o idoso", value: form.relation, onChange: (value) => update("relation", value), placeholder: "Filha, filho, sobrinha..." }),
          e(TextField, { label: "Principal preocupação", value: form.mainConcern, onChange: (value) => update("mainConcern", value), placeholder: "Ex.: quedas, solidão, rotina..." }),
          e(SelectField, { label: "Interesse em conhecer uma unidade piloto", value: form.pilotInterest, onChange: (value) => update("pilotInterest", value), options: [["sim", "Sim"], ["talvez", "Talvez"], ["nao", "Ainda não"]] })
        ),
        e("label", { className: "grid gap-2 text-sm font-semibold" },
          "Feedback aberto",
          e("textarea", { value: form.feedback, onChange: (event) => update("feedback", event.target.value), rows: 4, className: inputClass(), placeholder: "O que mais gerou confiança ou dúvida nesta proposta?" })
        ),
        e("div", { className: "grid gap-4 md:grid-cols-2" },
          e(RatingField, { label: "Clareza da proposta", value: form.clarity, onChange: (value) => update("clarity", value) }),
          e(RatingField, { label: "Confiança no serviço", value: form.trust, onChange: (value) => update("trust", value) }),
          e(RatingField, { label: "Utilidade do dashboard", value: form.dashboard, onChange: (value) => update("dashboard", value) }),
          e(RatingField, { label: "Percepção de privacidade", value: form.privacy, onChange: (value) => update("privacy", value) }),
          e(RatingField, { label: "Intenção de conhecer a solução", value: form.intent, onChange: (value) => update("intent", value) })
        ),
        e("div", { className: "flex justify-end" }, e(PrimaryButton, { type: "submit" }, "Entrar na lista de interessados"))
      )
    );
  }

  function ValidationMetricsSection() {
    const completionRate = Math.round((experimentMetrics.completed / experimentMetrics.started) * 100);
    const leadRate = Math.round((experimentMetrics.leads / experimentMetrics.visitors) * 100);
    const cac = experimentMetrics.investment / experimentMetrics.leads;

    return e("section", { className: "mx-auto max-w-7xl px-4 py-10 md:px-8" },
      e(SectionHeading, {
        eyebrow: "Experimentação",
        title: "Métricas simuladas do experimento",
        text: "Esta seção mostra como o protótipo pode orientar decisões de negócio: ajustar proposta de valor, priorizar funcionalidades, estimar aquisição de leads e decidir se vale avançar para entrevistas, landing pública ou piloto físico."
      }),
      e("div", { className: "mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4" },
        e(MetricCard, { label: "Visitantes", value: experimentMetrics.visitors }),
        e(MetricCard, { label: "Iniciaram simulação", value: experimentMetrics.started }),
        e(MetricCard, { label: "Concluíram simulação", value: experimentMetrics.completed }),
        e(MetricCard, { label: "Leads interessados", value: experimentMetrics.leads })
      ),
      e("div", { className: "mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]" },
        e("article", { className: "rounded-3xl border border-slate-900/10 bg-white p-6 shadow-premium" },
          e("h2", { className: "text-xl font-bold" }, "Indicadores executivos"),
          e("div", { className: "mt-5 grid gap-4" },
            e(ProgressRow, { label: "Taxa visitante → lead", value: leadRate }),
            e(ProgressRow, { label: "Conclusão do simulador", value: completionRate }),
            e(ProgressRow, { label: "Nota média de confiança", value: experimentMetrics.trustAverage * 20, suffix: `${experimentMetrics.trustAverage}/5` }),
            e(ProgressRow, { label: "Utilidade do dashboard", value: experimentMetrics.dashboardAverage * 20, suffix: `${experimentMetrics.dashboardAverage}/5` })
          ),
          e("div", { className: "mt-6 rounded-3xl bg-vivaz-cream p-5" },
            e("p", { className: "text-sm text-slate-600" }, "CAC estimado com investimento simulado de R$ 300 em tráfego"),
            e("strong", { className: "mt-1 block text-3xl" }, `R$ ${cac.toFixed(0)}`)
          )
        ),
        e(InfoPanel, { title: "Feedbacks qualitativos simulados", items: experimentMetrics.feedbacks })
      ),
      e("div", { className: "mt-6 rounded-[2rem] bg-vivaz-ink p-6 text-white shadow-soft" },
        e("p", { className: "text-sm font-bold uppercase tracking-[0.16em] text-vivaz-mint" }, "Leitura executiva"),
        e("p", { className: "mt-3 max-w-4xl leading-7 text-white/75" }, "A combinação de conversão, conclusão do simulador, confiança e feedback sobre privacidade indica se o familiar cuidador entende a proposta e se a Vivaz+ deve aprofundar precificação, LGPD, operação piloto e parceria com investidores ou operadores de saúde.")
      )
    );
  }

  function FinalCTA({ go }) {
    return e("section", { className: "px-4 py-16 md:px-8" },
      e("div", { className: "mx-auto max-w-7xl rounded-[2rem] bg-vivaz-ink p-8 text-white shadow-premium md:p-12" },
        e("div", { className: "grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-center" },
          e("div", null,
            e("h2", { className: "max-w-4xl text-3xl font-bold leading-tight md:text-5xl" }, "O futuro da moradia sênior precisa ser mais humano, inteligente e digno."),
            e("p", { className: "mt-5 max-w-2xl leading-7 text-white/72" }, "A Vivaz+ propõe uma nova forma de envelhecer: com autonomia, convivência, segurança e cuidado preventivo.")
          ),
          e("div", { className: "flex flex-col gap-3" },
            e(PrimaryButton, { onClick: () => go("simulacao"), inverted: true }, "Simular cuidado agora"),
            e(SecondaryButton, { onClick: () => go("metricas"), dark: true }, "Ver métricas de validação")
          )
        )
      )
    );
  }

  function calculateAttention(profile) {
    let score = 0;
    const age = Number(profile.age);
    if (age >= 80) score += 2;
    else if (age >= 75) score += 1;
    if (profile.living === "sozinho") score += 1;
    if (profile.independence === "semi-independente") score += 1;
    if (profile.independence === "apoio diario") score += 3;
    if (profile.concerns.includes("quedas")) score += 2;
    if (profile.concerns.includes("medicamentos")) score += 1;
    if (profile.concerns.includes("alimentação")) score += 1;
    if (profile.concerns.includes("solidão")) score += 1;
    if (profile.monitoring.includes("contato humano recorrente")) score += 1;

    if (score >= 7) return { level: "alto", reason: "Há sinais combinados de dependência, preocupações de segurança e necessidade de contato mais frequente." };
    if (score >= 3) return { level: "moderado", reason: "O perfil sugere acompanhamento preventivo, com foco em rotina, mobilidade e tranquilidade familiar." };
    return { level: "baixo", reason: "O perfil indica boa autonomia, com monitoramento discreto para manter segurança e bem-estar." };
  }

  function calculateSimulatorProgress(profile) {
    let points = 0;
    if (profile.elderName.trim()) points += 20;
    if (profile.age) points += 20;
    if (profile.living) points += 15;
    if (profile.independence) points += 15;
    if (profile.concerns.length) points += 15;
    if (profile.monitoring.length) points += 15;
    return points;
  }

  function formatLiving(value) {
    const map = { sozinho: "Mora sozinho", conjuge: "Com cônjuge", familia: "Com família" };
    return map[value] || value;
  }

  function conversionRate() {
    return Math.round((experimentMetrics.leads / experimentMetrics.visitors) * 100);
  }

  function SectionHeading({ eyebrow, title, text }) {
    return e("div", { className: "max-w-4xl" },
      e("span", { className: "rounded-full bg-vivaz-mint px-4 py-2 text-sm font-bold text-vivaz-teal" }, eyebrow),
      e("h2", { className: "mt-5 text-3xl font-bold leading-tight tracking-tight md:text-5xl" }, title),
      e("p", { className: "mt-4 max-w-3xl text-base leading-7 text-slate-600" }, text)
    );
  }

  function Badge({ children }) {
    return e("span", { className: "rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-bold text-vivaz-ink shadow-sm" }, children);
  }

  function PrimaryButton({ children, onClick, type = "button", inverted = false }) {
    return e("button", {
      type,
      onClick,
      className: inverted
        ? "rounded-full bg-white px-6 py-3 text-sm font-bold text-vivaz-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-vivaz-mint"
        : "rounded-full bg-vivaz-teal px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#26786f]"
    }, children);
  }

  function SecondaryButton({ children, onClick, dark = false }) {
    return e("button", {
      type: "button",
      onClick,
      className: dark
        ? "rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
        : "rounded-full border border-slate-900/15 bg-white px-6 py-3 text-sm font-bold text-vivaz-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-vivaz-sage"
    }, children);
  }

  function SolutionCard({ item }) {
    return e("article", { className: "group overflow-hidden rounded-3xl border border-slate-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium" },
      e("div", { className: "relative h-48 overflow-hidden bg-vivaz-sage" },
        e(VisualImage, { src: item.image, alt: item.title }),
        e("span", { className: "absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 font-bold text-vivaz-teal shadow-sm" }, item.icon)
      ),
      e("div", { className: "p-5" },
        e("h3", { className: "text-lg font-bold" }, item.title),
        e("p", { className: "mt-2 text-sm leading-6 text-slate-600" }, item.text)
      )
    );
  }

  function InfoCard({ title, text }) {
    return e("article", { className: "rounded-3xl border border-slate-900/10 bg-white p-6 shadow-sm" },
      e("h3", { className: "text-lg font-bold" }, title),
      e("p", { className: "mt-3 text-sm leading-6 text-slate-600" }, text)
    );
  }

  function MiniStat({ label, value }) {
    return e("div", { className: "rounded-2xl border border-slate-900/10 bg-white/90 p-4 shadow-sm" },
      e("p", { className: "text-xs font-bold uppercase tracking-[0.14em] text-slate-500" }, label),
      e("strong", { className: "mt-1 block text-xl text-vivaz-ink" }, value)
    );
  }

  function IndicatorCard({ label, value, detail, emphasis }) {
    return e("article", { className: `${emphasis ? "bg-vivaz-ink text-white" : "bg-white"} rounded-3xl border border-slate-900/10 p-5 shadow-sm` },
      e("p", { className: emphasis ? "text-sm text-white/62" : "text-sm text-slate-500" }, label),
      e("strong", { className: "mt-2 block text-3xl capitalize tracking-tight" }, value),
      e("p", { className: emphasis ? "mt-3 text-sm text-white/66" : "mt-3 text-sm text-slate-500" }, detail)
    );
  }

  function InfoPanel({ title, items }) {
    return e("article", { className: "rounded-3xl border border-slate-900/10 bg-white p-6 shadow-soft" },
      e("h2", { className: "text-xl font-bold" }, title),
      e("div", { className: "mt-5 grid gap-3" },
        items.map((item, index) => e("div", { key: item, className: "flex gap-3 rounded-2xl bg-vivaz-sage p-4" },
          e("span", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-vivaz-teal" }, index + 1),
          e("p", { className: "text-sm leading-6 text-slate-700" }, item)
        ))
      )
    );
  }

  function MetricCard({ label, value }) {
    return e("article", { className: "rounded-3xl border border-slate-900/10 bg-white p-6 shadow-sm" },
      e("p", { className: "text-sm text-slate-500" }, label),
      e("strong", { className: "mt-2 block text-4xl tracking-tight" }, value)
    );
  }

  function ProgressRow({ label, value, suffix }) {
    const shown = suffix || `${Math.round(value)}%`;
    return e("div", null,
      e("div", { className: "flex items-center justify-between gap-4 text-sm" }, e("span", { className: "font-semibold text-slate-700" }, label), e("strong", null, shown)),
      e("div", { className: "mt-2 h-3 rounded-full bg-vivaz-sage" },
        e("div", { className: "h-3 rounded-full bg-vivaz-teal", style: { width: `${Math.min(value, 100)}%` } })
      )
    );
  }

  function FormCard({ children }) {
    return e("div", { className: "rounded-3xl border border-slate-900/10 bg-[#fbfcfa] p-5" }, children);
  }

  function TextField({ label, value, onChange, placeholder, type = "text" }) {
    return e("label", { className: "grid gap-2 text-sm font-semibold text-slate-700" },
      label,
      e("input", { type, value, onChange: (event) => onChange(event.target.value), className: inputClass(), placeholder })
    );
  }

  function SelectField({ label, value, onChange, options }) {
    return e("label", { className: "grid gap-2 text-sm font-semibold text-slate-700" },
      label,
      e("select", { value, onChange: (event) => onChange(event.target.value), className: inputClass() },
        options.map(([optionValue, optionLabel]) => e("option", { key: optionValue, value: optionValue }, optionLabel))
      )
    );
  }

  function CheckGroup({ label, options, selected, onToggle }) {
    return e("fieldset", { className: "grid gap-3" },
      e("legend", { className: "text-sm font-semibold text-slate-700" }, label),
      e("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3" },
        options.map((option) => e("label", { key: option, className: selected.includes(option) ? selectedChoiceClass() : choiceClass() },
          e("input", { type: "checkbox", checked: selected.includes(option), onChange: () => onToggle(option), className: "h-4 w-4 accent-vivaz-teal" }),
          e("span", { className: "capitalize" }, option)
        ))
      )
    );
  }

  function RatingField({ label, value, onChange }) {
    return e("div", { className: "rounded-2xl border border-slate-900/10 p-4" },
      e("div", { className: "flex items-center justify-between gap-3" },
        e("label", { className: "text-sm font-semibold text-slate-700" }, label),
        e("strong", { className: "text-vivaz-teal" }, value)
      ),
      e("input", { type: "range", min: "1", max: "5", value, onChange: (event) => onChange(event.target.value), className: "mt-4 w-full accent-vivaz-teal" }),
      e("div", { className: "mt-1 flex justify-between text-xs text-slate-400" }, e("span", null, "1"), e("span", null, "5"))
    );
  }

  function inputClass() {
    return "w-full rounded-2xl border border-slate-900/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-vivaz-teal focus:ring-4 focus:ring-vivaz-mint";
  }

  function choiceClass() {
    return "flex min-h-12 items-center gap-3 rounded-2xl border border-slate-900/12 bg-white px-4 py-3 text-sm font-medium text-slate-700";
  }

  function selectedChoiceClass() {
    return "flex min-h-12 items-center gap-3 rounded-2xl border border-vivaz-teal bg-vivaz-mint px-4 py-3 text-sm font-semibold text-vivaz-ink";
  }

  function AttentionBadge({ level }) {
    const color = level === "alto" ? "bg-red-50 text-red-700" : level === "moderado" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700";
    return e("span", { className: `w-fit rounded-full px-4 py-2 text-sm font-bold capitalize ${color}` }, `Atenção ${level}`);
  }

  function ProfileChip({ label, value }) {
    return e("div", { className: "rounded-2xl border border-slate-900/10 bg-white p-4" },
      e("p", { className: "text-xs uppercase tracking-[0.14em] text-slate-400" }, label),
      e("strong", { className: "mt-1 block" }, value)
    );
  }

  function VisualImage({ src, alt }) {
    return e("img", { src, alt, className: "visual-asset rounded-[1.35rem]" });
  }

  function Footer({ goSection, go }) {
    return e("footer", { className: "border-t border-slate-900/10 bg-white px-4 py-10 text-sm text-slate-500 md:px-8" },
      e("div", { className: "mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between" },
        e("div", null,
          e("strong", { className: "block text-base text-vivaz-ink" }, "Vivaz+ Care Preview"),
          e("span", null, "Protótipo acadêmico com dados simulados para validação de mercado.")
        ),
        e("div", { className: "flex flex-wrap gap-3" },
          e("button", { onClick: () => goSection("solution"), className: "font-semibold hover:text-vivaz-teal" }, "Solução"),
          e("button", { onClick: () => go("simulacao"), className: "font-semibold hover:text-vivaz-teal" }, "Simulação"),
          e("button", { onClick: () => go("metricas"), className: "font-semibold hover:text-vivaz-teal" }, "Métricas")
        )
      )
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(e(App));
})();
