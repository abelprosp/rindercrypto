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
    destination.setAttribute("tabindex", "-1");
    destination.focus({ preventScroll: true });
  });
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

const canvas = document.querySelector("#orb");
const context = canvas.getContext("2d");

function drawOrb() {
  const { width, height } = canvas.getBoundingClientRect();
  const density = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * density;
  canvas.height = height * density;
  context.scale(density, density);

  const step = width < 600 ? 7 : 9;
  const columns = Math.ceil(width / step);
  const rows = Math.ceil(height / step);

  for (let column = 0; column < columns; column++) {
    const horizontal = column / columns;
    const arc = .66 - .43 * Math.sin(horizontal * Math.PI);
    const wave = Math.sin(horizontal * 13) * .07;
    for (let row = 0; row < rows; row++) {
      const vertical = row / rows;
      if (vertical < arc + wave) continue;
      const noise = Math.abs(Math.sin(column * 17.13 + row * 81.43) * 43758.5453) % 1;
      const band = Math.sin(horizontal * 25 + vertical * 12) * .14 + .6;
      if (noise > band) continue;
      const opacity = Math.min(.82, (vertical - arc - wave) * 2.8) * (.56 + noise);
      context.fillStyle = `rgba(180, 217, 203, ${opacity})`;
      context.fillRect(column * step, row * step, 1, 1 + noise * 3);
    }
  }
}

if (context) {
  new ResizeObserver(drawOrb).observe(canvas);
}
