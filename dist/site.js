const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  const expanded = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(expanded));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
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

  const x = width * .56;
  const y = height * .51;
  const radius = Math.min(width * .35, height * .39);
  const glow = context.createRadialGradient(x, y, radius * .2, x, y, radius * 1.48);
  glow.addColorStop(0, "#174a39");
  glow.addColorStop(.69, "#123a2f");
  glow.addColorStop(1, "#123a2f00");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "#6df3bd25";
  for (const offset of [1.1, 1.24, 1.38]) {
    context.beginPath();
    context.ellipse(x, y, radius * offset, radius * offset * .79, -.29, 0, Math.PI * 2);
    context.stroke();
  }

  for (let index = 0; index < 6600; index++) {
    const latitude = Math.acos(1 - 2 * (index + .5) / 6600);
    const longitude = index * 2.399963;
    const depth = Math.sin(latitude) * Math.cos(longitude);
    if (depth < -.12) continue;

    const horizontal = Math.sin(latitude) * Math.sin(longitude);
    const vertical = Math.cos(latitude);
    const stripe = Math.sin(horizontal * 12 + vertical * 8 + depth * 3);
    const px = x + radius * (horizontal + vertical * .12);
    const py = y + radius * (vertical * .91 - horizontal * .16);
    const alpha = .15 + Math.max(0, depth) * .33 + Math.max(0, stripe) * .33;
    context.fillStyle = `rgba(117, 247, 189, ${alpha})`;
    context.fillRect(px, py, 1 + Math.max(0, stripe) * 1.1, 1 + Math.max(0, stripe) * 1.3);
  }
}

if (context) {
  new ResizeObserver(drawOrb).observe(canvas);
}
