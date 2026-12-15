// ---------- 1. Тоолуур ба жилийн явц ----------
const ehlel = new Date(2026, 0, 1);
const shineJil = new Date(2027, 0, 1);
const el = id => document.getElementById(id);

function toolloh() {
  const odoo = new Date();
  const uldsen = Math.max(0, shineJil - odoo);
  const s = Math.floor(uldsen / 1000);
  el("udur").textContent = Math.floor(s / 86400);
  el("tsag").textContent = Math.floor(s / 3600) % 24;
  el("minut").textContent = Math.floor(s / 60) % 60;
  el("sekund").textContent = s % 60;
  if (uldsen === 0) document.querySelector("h1").textContent = "Шинэ жилийн мэнд! 🎉";

  const huvi = Math.min(100, (odoo - ehlel) / (shineJil - ehlel) * 100);
  el("yavts").style.width = huvi + "%";
  el("huvi").textContent = "2026 оны " + huvi.toFixed(2) + "% өнгөрлөө";
}
toolloh();
setInterval(toolloh, 1000);

// ---------- 2. Цас ба салют (canvas) ----------
const canvas = el("tenger");
const ctx = canvas.getContext("2d");

function hemjee() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
hemjee();
addEventListener("resize", hemjee);

const tsas = Array.from({ length: 130 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: Math.random() * 3 + 1,
  v: Math.random() + 0.5
}));
let ochis = [];

// Нэг салютын дэлбэрэлт
function salyut(x, y) {
  const ungu = Math.random() * 360;
  for (let i = 0; i < 70; i++) {
    const ontsog = Math.random() * Math.PI * 2;
    const hurd = Math.random() * 5 + 1;
    ochis.push({
      x, y,
      dx: Math.cos(ontsog) * hurd,
      dy: Math.sin(ontsog) * hurd,
      nas: 1,
      ungu
    });
  }
}

let umnuhZurag = 0;
function zurah(odoo = 0) {
  const k = umnuhZurag ? Math.min(3, (odoo - umnuhZurag) / (1000 / 60)) : 1;
  umnuhZurag = odoo;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255,255,255,.75)";
  for (const t of tsas) {
    t.y += t.v * k;
    t.x += Math.sin(t.y / 40) * 0.5 * k;
    if (t.y > canvas.height) { t.y = -5; t.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const o of ochis) {
    o.x += o.dx * k;
    o.y += o.dy * k;
    o.dy += 0.05 * k;       // таталцал
    o.nas -= 0.012 * k;     // аажим унтарна
    ctx.fillStyle = `hsla(${o.ungu}, 100%, 65%, ${Math.max(0, o.nas)})`;
    ctx.beginPath();
    ctx.arc(o.x, o.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ochis = ochis.filter(o => o.nas > 0);

  requestAnimationFrame(zurah);
}
zurah();

// ---------- 3. Товч ----------
const ugs = [
  "эрүүл энх, аз жаргал хүсье!",
  "шинэ онд бүх ажил тань бүтэмжтэй байг!",
  "мөрөөдөл тань биелэх болтугай!",
  "инээд хөөрөөр дүүрэн жил болог!"
];

el("tovch").addEventListener("click", () => {
  const ner = el("ner").value.trim() || "Найз аа";
  el("mendchilgee").textContent = ner + ", " + ugs[Math.floor(Math.random() * ugs.length)];
  for (let i = 0; i < 6; i++) {
    setTimeout(() => salyut(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.6
    ), i * 250);
  }
});
