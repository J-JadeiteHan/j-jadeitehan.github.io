(() => {
  "use strict";
  const openButton = document.querySelector("#open-search");
  const panel = document.querySelector("#search");
  const field = panel.querySelector("input");
  const status = panel.querySelector("[role=status]");
  const results = panel.querySelector(".results");
  const sections = Array.from(document.querySelectorAll("main h1, main p"));
  let current;
  function showResults() {
    const query = field.value.trim().toLowerCase();
    results.textContent = "";
    status.textContent = "";
    if (!query) return;
    for (const section of sections) {
      const text = section.textContent.trim().replace(/\s+/g, " ");
      const start = text.toLowerCase().indexOf(query);
      if (start < 0) continue;
      const item = document.createElement("button");
      item.type = "button";
      const hit = document.createElement("mark");
      hit.textContent = text.slice(start, start + query.length);
      item.append(text.slice(0, start), hit, text.slice(start + query.length));
      item.onclick = () => {
        panel.close();
        section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
        section.scrollIntoView({ block: "center" });
        current?.cancel();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          current = section.animate(
            [{ backgroundColor: "rgba(255, 211, 88, .5)" }, { backgroundColor: "transparent" }],
            { duration: 1600 }
          );
        }
      };
      results.append(item);
    }
    const count = results.childElementCount;
    status.textContent = count ? count + (count === 1 ? " result" : " results") : "No results found";
  }
  openButton.hidden = false;
  openButton.addEventListener("click", () => {
    panel.showModal();
    field.focus();
  });
  panel.addEventListener("close", () => {
    field.value = "";
    showResults();
  });
  panel.addEventListener("click", event => {
    if (event.target === panel) panel.close();
  });
  field.addEventListener("input", showResults);
  field.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      results.firstElementChild?.click();
    }
  });
})();
