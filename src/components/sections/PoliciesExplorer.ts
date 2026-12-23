function initPoliciesExplorer() {
  document
    .querySelectorAll<HTMLElement>("[data-policies-explorer]")
    .forEach((root) => {
      if (root.dataset.peBound === "true") return;
      root.dataset.peBound = "true";

      const tabs = Array.from(
        root.querySelectorAll<HTMLButtonElement>("[data-policy-filter]")
      );
      const cards = Array.from(
        root.querySelectorAll<HTMLButtonElement>("[data-policy-card]")
      );
      const panels = Array.from(
        root.querySelectorAll<HTMLElement>("[data-policy-panel]")
      );
      const closeButtons = Array.from(
        root.querySelectorAll<HTMLButtonElement>("[data-policy-close]")
      );

      function setExpanded(cardId: string | null) {
        cards.forEach((card) => {
          const isMatch = card.dataset.policyCard === cardId;
          card.setAttribute("aria-expanded", String(isMatch));
          card.classList.toggle("is-expanded", isMatch);
          const label = card.querySelector(".pe-card__action-label");
          if (label) {
            label.textContent = isMatch ? "Hide details" : "Read policy";
          }
        });

        panels.forEach((panel) => {
          const isMatch = panel.dataset.policyPanel === cardId;
          panel.hidden = !isMatch;
        });
      }

      function setFilter(category: string) {
        tabs.forEach((tab) => {
          const active = tab.dataset.policyFilter === category;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
          tab.tabIndex = active ? 0 : -1;
        });

        let expandedVisible = false;
        cards.forEach((card) => {
          const visible =
            category === "all" || card.dataset.category === category;
          card.hidden = !visible;
          if (visible && card.getAttribute("aria-expanded") === "true") {
            expandedVisible = true;
          }
        });

        if (!expandedVisible) {
          setExpanded(null);
        }
      }

      tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {
          setFilter(tab.dataset.policyFilter ?? "all");
        });

        tab.addEventListener("keydown", (event) => {
          if (tabs.length === 0) return;

          let nextIndex: number | null = null;
          if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % tabs.length;
          } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + tabs.length) % tabs.length;
          } else if (event.key === "Home") {
            nextIndex = 0;
          } else if (event.key === "End") {
            nextIndex = tabs.length - 1;
          }

          if (nextIndex === null) return;

          event.preventDefault();
          const nextTab = tabs[nextIndex];
          setFilter(nextTab.dataset.policyFilter ?? "all");
          nextTab.focus();
        });
      });

      cards.forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.dataset.policyCard ?? null;
          const currentlyOpen = card.getAttribute("aria-expanded") === "true";
          const nextId = currentlyOpen ? null : id;
          setExpanded(nextId);

          if (nextId) {
            const panel = root.querySelector<HTMLElement>(
              `[data-policy-panel="${nextId}"]`
            );
            panel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      });

      closeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.policyClose;
          setExpanded(null);
          if (id) {
            root
              .querySelector<HTMLButtonElement>(`[data-policy-card="${id}"]`)
              ?.focus();
          }
        });
      });

      root.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          const openCard = cards.find(
            (c) => c.getAttribute("aria-expanded") === "true"
          );
          if (openCard) {
            setExpanded(null);
            openCard.focus();
          }
        }
      });
    });
}

initPoliciesExplorer();
document.addEventListener("astro:page-load", initPoliciesExplorer);
