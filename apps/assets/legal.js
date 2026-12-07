(() => {
  const root = document.documentElement;
  const switcher = document.querySelector(".language-switcher");

  function setLanguage(language) {
    const nextLanguage = language === "ko" ? "ko" : "en";
    root.dataset.language = nextLanguage;
    root.lang = nextLanguage;

    document.querySelectorAll("[data-language-option]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.languageOption === nextLanguage),
      );
    });

    const title = root.dataset[`title${nextLanguage === "ko" ? "Ko" : "En"}`];
    const description =
      root.dataset[`description${nextLanguage === "ko" ? "Ko" : "En"}`];
    if (title) document.title = title;

    const descriptionElement = document.querySelector('meta[name="description"]');
    if (descriptionElement && description) {
      descriptionElement.setAttribute("content", description);
    }
  }

  switcher?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-language-option]");
    if (button) setLanguage(button.dataset.languageOption);
  });

  setLanguage(root.dataset.language);
})();
