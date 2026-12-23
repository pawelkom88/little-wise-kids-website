const initHeader = () => {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header || header.dataset.ready) return;
  header.dataset.ready = "true";

  const body = document.body;
  const toggle = header.querySelector<HTMLButtonElement>("[data-mobile-toggle]");
  const panel = header.querySelector<HTMLElement>("[data-mobile-panel]");

  if (!toggle || !panel) return;

  const setOpen = (open: boolean) => {
    const updateState = () => {
      body.classList.toggle("menu-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      panel.inert = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    if ("startViewTransition" in document) {
      ((document as unknown) as { startViewTransition: Function }).startViewTransition(updateState);
    } else {
      updateState();
    }
  };

  toggle.addEventListener("click", () => {
    setOpen(!body.classList.contains("menu-open"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && body.classList.contains("menu-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  header
    .querySelectorAll<HTMLAnchorElement>("[data-nav-link]")
    .forEach((link) =>
      link.addEventListener("click", () => {
        setOpen(false);
      })
    );

  header
    .querySelectorAll<HTMLElement>("[data-mobile-group]")
    .forEach((group) => {
      const btn = group.querySelector<HTMLButtonElement>("[data-mobile-group-toggle]");
      const subPanel = group.querySelector<HTMLElement>("[data-mobile-group-panel]");
      if (!btn || !subPanel) return;

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        subPanel.hidden = expanded;
        group.classList.toggle("is-expanded", !expanded);
      });
    });

  header
    .querySelectorAll<HTMLElement>(".site-nav__group")
    .forEach((group) => {
      const trigger = group.querySelector<HTMLAnchorElement>(
        ".site-nav__link--has-menu"
      );
      if (!trigger) return;

      const setGroupExpanded = (expanded: boolean) => {
        trigger.setAttribute("aria-expanded", String(expanded));
      };

      group.addEventListener("mouseenter", () => setGroupExpanded(true));
      group.addEventListener("mouseleave", () => setGroupExpanded(false));
      group.addEventListener("focusin", () => setGroupExpanded(true));
      group.addEventListener("focusout", (event) => {
        const next = event.relatedTarget as Node | null;
        if (!next || !group.contains(next)) {
          setGroupExpanded(false);
        }
      });
    });

  const desktopViewport = matchMedia("(min-width: 64rem)");
  const resetForBreakpoint = () => {
    if (desktopViewport.matches) {
      setOpen(false);
    }
  };
  desktopViewport.addEventListener("change", resetForBreakpoint);
};

document.addEventListener("astro:page-load", initHeader);
