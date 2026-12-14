const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
const mobile = matchMedia("(max-width: 700px)");
menu.hidden = false;
nav.classList.add("enhanced");

function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  const expanded = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(expanded));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    if (!mobile.matches) return;
    closeMenu();
    const destination = document.querySelector(link.hash);
    requestAnimationFrame(() => destination.querySelector("h2").focus({ preventScroll: true }));
  });
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".header")) closeMenu();
});
mobile.addEventListener("change", () => {
  const focused = document.activeElement;
  closeMenu();
  if (mobile.matches && nav.contains(focused)) menu.focus();
  if (!mobile.matches && focused === menu) nav.querySelector("a").focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});

const canvas = document.querySelector("#market-art");
const context = canvas.getContext("2d");

function drawOrb() {
  const { width, height } = canvas.getBoundingClientRect();
  const density = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * density;
  canvas.height = height * density;
  context.scale(density, density);

  const spacing = width < 600 ? 7 : 9;
  const columns = Math.ceil(width / spacing);
  const rows = Math.ceil(height / spacing);

  for (let column = 0; column < columns; column++) {
    const horizontal = column / columns;
    const crest = .60 - .28 * Math.sin(horizontal * 3.9 - .2);
    const ripple = .11 * Math.sin(horizontal * 13 - 2);
    for (let row = 0; row < rows; row++) {
      const vertical = row / rows;
      const depth = vertical - crest - ripple;
      if (depth < 0) continue;
      const grain = Math.abs(Math.sin(column * 19.31 + row * 75.57) * 18057.32) % 1;
      const contour = Math.sin(depth * 28 - horizontal * 12);
      if (grain > .62 + contour * .21) continue;
      const alpha = Math.min(.86, depth * 2.7) * (.37 + grain * .72);
      context.fillStyle = `rgba(183, 229, 208, ${alpha})`;
      context.fillRect(column * spacing, row * spacing, 1, 1 + grain * 4);
    }
  }
}

if (context && canvas.getBoundingClientRect().height) {
  new ResizeObserver(drawOrb).observe(canvas);
}
