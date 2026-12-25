(() => {
  const $ = (id) => document.getElementById(id);
  const view = $("view"), panel = $("panel"), menu = $("menu"), burger = $("burger"), langButton = $("lang");
  let lang = localStorage.getItem("lang") || (navigator.language.startsWith("pt") ? "pt" : "en");
  let open = null;

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };
  const page = () => (location.hash.slice(1) in TEXT.pt.nav ? location.hash.slice(1) : "projects");
  const link = (href, text) => el("a", { href, textContent: text, target: "_blank", rel: "noopener" });

  function setMenu(show) {
    menu.hidden = !show;
    burger.setAttribute("aria-expanded", String(show));
  }

  function closePanel(restoreFocus) {
    const tile = open && document.querySelector(`[data-id="${open}"]`);
    open = null;
    panel.hidden = true;
    document.body.classList.remove("panel-open");
    if (tile) {
      tile.setAttribute("aria-pressed", "false");
      if (restoreFocus) tile.focus();
    }
  }

  function openPanel(project) {
    if (open === project.id) return closePanel(true);
    closePanel(false);
    open = project.id;
    const t = TEXT[lang], [title, body] = project[lang];
    const close = el("button", { type: "button", className: "close", textContent: "×", onclick: () => closePanel(true) });
    close.setAttribute("aria-label", t.close);
    panel.replaceChildren(close,
      el("h2", { textContent: project.id }),
      el("p", {}, el("strong", { textContent: title })),
      el("p", { textContent: body }),
      el("p", { className: "stack", textContent: project.stack.join(" · ") }),
      project.private ? el("p", { className: "stack", textContent: t.private }) : el("p", {}, link(GH + project.id, t.code)),
      project.page ? el("p", {}, link(project.page, t.page)) : "");
    panel.hidden = false;
    document.body.classList.add("panel-open");
    document.querySelector(`[data-id="${project.id}"]`).setAttribute("aria-pressed", "true");
    close.focus({ preventScroll: true });
  }

  const grid = (lista) => el("div", { className: "grid" }, ...lista.map((p) => {
    const tile = el("button", { type: "button", className: "tile", onclick: () => openPanel(p) },
      el("strong", { textContent: p.id }),
      el("span", { textContent: p[lang][0] }),
      el("span", { className: "stack", textContent: p.stack.join(" · ") }));
    tile.dataset.id = p.id;
    tile.setAttribute("aria-pressed", "false");
    return tile;
  }));

  const views = {
    projects: (t) => [
      el("p", { className: "intro", textContent: t.intro }),
      el("h2", { className: "group", textContent: t.featured }),
      grid(PROJECTS.filter((p) => p.featured)),
      el("h2", { className: "group", textContent: t.others }),
      grid(PROJECTS.filter((p) => !p.featured)),
    ],
    about: (t) => [el("article", { className: "page" },
      el("h1", { textContent: t.nav.about }),
      ...t.about.map((p) => el("p", { textContent: p })))],
    skills: (t) => [el("article", { className: "page" },
      el("h1", { textContent: t.nav.skills }),
      ...t.skills.flatMap(([h, p]) => [el("h2", { textContent: h }), el("p", { textContent: p })]),
      el("h2", { textContent: t.training.title }),
      el("p", { textContent: t.training.text }),
      el("p", {}, link(t.training.url, t.training.link)))],
    contact: (t) => [el("article", { className: "page" },
      el("h1", { textContent: t.nav.contact }),
      el("p", { textContent: t.contact }),
      el("ul", {},
        el("li", {}, link(LINKEDIN, "LinkedIn")),
        el("li", {}, link(GH.slice(0, -1), "GitHub"))))],
  };

  function render() {
    const t = TEXT[lang], current = page();
    closePanel(false);
    setMenu(false);
    document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
    langButton.textContent = t.other;
    langButton.setAttribute("aria-label", t.otherLabel);
    burger.setAttribute("aria-label", t.menu);
    menu.replaceChildren(...Object.entries(t.nav).map(([key, label]) => {
      const a = el("a", { href: "#" + key, textContent: label, onclick: () => setMenu(false) });
      if (key === current) a.setAttribute("aria-current", "page");
      return a;
    }));
    view.replaceChildren(...views[current](t));
    window.scrollTo(0, 0);
  }

  burger.onclick = () => setMenu(menu.hidden);
  langButton.onclick = () => { lang = lang === "pt" ? "en" : "pt"; localStorage.setItem("lang", lang); render(); };
  addEventListener("hashchange", render);
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!menu.hidden) { setMenu(false); burger.focus(); } else if (open) closePanel(true);
  });
  render();
})();
