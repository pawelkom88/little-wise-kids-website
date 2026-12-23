function initCopyEmailButtons() {
  document
    .querySelectorAll<HTMLButtonElement>("[data-copy-email]")
    .forEach((btn) => {
      if (btn.dataset.copyBound === "true") return;
      btn.dataset.copyBound = "true";

      btn.addEventListener("click", async () => {
        const email = btn.dataset.copyEmail;
        if (!email) return;

        const container = btn.closest(".wp-return-card__actions");
        const status =
          container?.querySelector<HTMLElement>("[data-copy-status]");

        let resetTimer = Number(btn.dataset.resetTimer || "0");
        if (resetTimer) window.clearTimeout(resetTimer);

        if (status) status.textContent = "";

        try {
          await navigator.clipboard.writeText(email);
          if (status) {
            status.textContent = `${email} copied to clipboard.`;
          }
          btn.classList.add("is-copied");
        } catch {
          if (status) {
            status.textContent = `Could not copy automatically: ${email}`;
          }
          return;
        }

        resetTimer = window.setTimeout(() => {
          btn.classList.remove("is-copied");
          if (status) status.textContent = "";
        }, 2200);
        btn.dataset.resetTimer = String(resetTimer);
      });
    });
}

initCopyEmailButtons();
document.addEventListener("astro:page-load", initCopyEmailButtons);
