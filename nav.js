(() => {
  const copyrightYear = document.getElementById("copyright-year");
  if (copyrightYear) copyrightYear.textContent = String(new Date().getFullYear());

  const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Budapest", weekday: "long" })
    .format(new Date())
    .toLowerCase();
  const today = document.querySelector(`.hours [data-weekday="${weekday}"]`);
  if (today) {
    today.classList.add("current-day");
    today.setAttribute("aria-current", "date");
  }

  // Árlista: kategóriaváltás és keresés. JavaScript nélkül minden kategória látszik.
  const prices = document.getElementById("arlista");
  if (!prices) return;
  const groups = [...prices.querySelectorAll(".price-group")];
  const buttons = [...prices.querySelectorAll(".cats button")];
  const search = prices.querySelector("input[type=search]");
  const found = prices.querySelector(".found-heading");
  const empty = prices.querySelector(".price-empty");
  const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let selected = 0;

  const render = () => {
    const query = plain(search.value.trim());
    let count = 0;
    groups.forEach((group, index) => {
      let matches = 0;
      group.querySelectorAll(".price-row").forEach((row) => {
        const text = `${group.querySelector("h3").textContent} ${row.querySelector(".price-name").textContent}`;
        const match = !query || plain(text).includes(query);
        row.hidden = !match;
        const extra = row.querySelector(".price-extra");
        if (extra) extra.hidden = !query;
        if (match) matches += 1;
      });
      group.hidden = query ? matches === 0 : index !== selected;
      group.querySelector("h3").hidden = Boolean(query);
      const note = group.querySelector(".group-note");
      if (note) note.hidden = Boolean(query);
      if (query) count += matches;
    });
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(!query && index === selected)));
    found.hidden = !query;
    found.textContent = `${found.dataset.label}: ${count}`;
    empty.hidden = !query || count > 0;
  };

  buttons.forEach((button, index) =>
    button.addEventListener("click", () => {
      selected = index;
      search.value = "";
      render();
    }),
  );
  search.addEventListener("input", render);
  document.documentElement.classList.add("js");
  prices.querySelectorAll("[data-needs-js]").forEach((element) => (element.hidden = false));
  render();
})();
