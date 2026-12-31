(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#burger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => menu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });

  // Comparador: precio entre mililitros
  const cmp = $("#cmp");
  if (cmp) {
    const num = (s) => parseFloat($(s).value.replace(",", ".")), out = $("#cmpOut"), ini = out.textContent;
    cmp.hidden = false;
    cmp.addEventListener("submit", (e) => e.preventDefault());
    cmp.addEventListener("input", () => {
      const [pa, ma, pb, mb] = ["#pa", "#ma", "#pb", "#mb"].map(num);
      if (![pa, ma, pb, mb].every((x) => x > 0)) { out.textContent = ini; return; }
      const a = pa / ma, b = pb / mb, d = Math.round((1 - Math.min(a, b) / Math.max(a, b)) * 100);
      out.textContent = d < 1 ? "Salen casi igual por mililitro." : `Sale mejor el ${a < b ? "A" : "B"}: cada mililitro cuesta un ${d}% menos.`;
    });
  }
})();
