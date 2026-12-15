// ===== Цэс солих =====
let idevhteiHuudas = "nuur";
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  idevhteiHuudas = tab.dataset.t;
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("idevhtei", t === tab));
  document.querySelectorAll("main section").forEach(s => s.hidden = s.id !== idevhteiHuudas);
}));

// ===== Тест =====
const asuultuud = [
  { a: "Монголд шинэ жилээр хэн бэлэг тараадаг вэ?", h: ["Өвлийн өвгөн", "Зуны өвгөн", "Уулын эзэн"], z: 0 },
  { a: "1-р сар хэдэн өдөртэй вэ?", h: ["30", "31", "28"], z: 1 },
  { a: "Цасан ширхэг ихэвчлэн хэдэн талтай вэ?", h: ["5", "8", "6"], z: 2 },
  { a: "2027 оны Цагаан сараар ямар жил эхлэх вэ?", h: ["Морин", "Хонин", "Бичин"], z: 1 },
  { a: "2027 он хэдэн өдөртэй вэ?", h: ["365", "366", "364"], z: 0 }
];
let nomer = 0, zuvToo = 0;

function asuultHaruulah() {
  el("hariultuud").innerHTML = "";
  el("dun").textContent = "";

  if (nomer === asuultuud.length) {
    el("dugaar").textContent = "";
    el("asuult").textContent = `Та ${asuultuud.length}-аас ${zuvToo} зөв хариуллаа 🎉`;
    if (zuvToo === asuultuud.length) salyut(innerWidth / 2, innerHeight / 3);
    tovchNemeh("Дахин өгөх", () => { nomer = zuvToo = 0; asuultHaruulah(); });
    return;
  }

  const q = asuultuud[nomer];
  el("dugaar").textContent = `Асуулт ${nomer + 1} / ${asuultuud.length}`;
  el("asuult").textContent = q.a;
  q.h.forEach((hariult, i) => tovchNemeh(hariult, tovch => {
    const buttons = el("hariultuud").querySelectorAll("button");
    buttons.forEach(b => b.disabled = true);
    buttons[q.z].classList.add("zuv");
    if (i === q.z) zuvToo++;
    else tovch.classList.add("buruu");
    setTimeout(() => { nomer++; asuultHaruulah(); }, 1100);
  }));
}

function tovchNemeh(bichig, uildel) {
  const b = document.createElement("button");
  b.textContent = bichig;
  b.onclick = () => uildel(b);
  el("hariultuud").appendChild(b);
}
asuultHaruulah();

// ===== Тоглоом: Бэлэг баригч =====
const talbar = el("talbar");
const g = talbar.getContext("2d");
let sagsX = 240, zuilsuud = [], onoo = 0, deed = 0, duusah = 0, yavj = false;
let umnuh = 0, suuld = 0;

talbar.addEventListener("pointermove", hudulguh);
talbar.addEventListener("pointerdown", hudulguh);
function hudulguh(e) {
  const r = talbar.getBoundingClientRect();
  const x = (e.clientX - r.left) * talbar.width / r.width;
  sagsX = Math.min(450, Math.max(30, x)); // талбараас гаргахгүй
}
addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") sagsX = Math.max(30, sagsX - 35);
  if (e.key === "ArrowRight") sagsX = Math.min(450, sagsX + 35);
});

el("ehleh").addEventListener("click", () => {
  if (yavj) return;
  onoo = 0; zuilsuud = []; yavj = true;
  umnuh = suuld = performance.now();
  duusah = Date.now() + 30000;
  el("onoo").textContent = 0;
  togloh(umnuh);
});

function togloh(odoo) {
  // 60 Гц-тэй харьцуулсан алхам: дэлгэц бүрт ижил хурдтай
  const k = Math.min(3, Math.max(0, odoo - umnuh) / (1000 / 60));
  umnuh = odoo;
  const uldsen = Math.ceil((duusah - Date.now()) / 1000);
  el("hugatsaa").textContent = Math.max(0, uldsen);
  g.clearRect(0, 0, 480, 360);
  g.textAlign = "center";
  g.font = "34px sans-serif";
  g.fillStyle = "#fff";

  if (uldsen <= 0) {
    yavj = false;
    deed = Math.max(deed, onoo);
    el("deed").textContent = deed;
    onooHadgalah(onoo);
    g.fillText(`Дууслаа! Оноо: ${onoo}`, 240, 180);
    return;
  }

  if (odoo - suuld >= 500) {   // хагас секунд тутамд
    suuld = odoo;
    zuilsuud.push({ x: 30 + Math.random() * 420, y: 0, t: Math.random() < 0.25 ? "💣" : "🎁" });
  }
  zuilsuud = zuilsuud.filter(z => {
    z.y += 3.5 * k;
    g.fillText(z.t, z.x, z.y);
    if (z.y > 310 && z.y < 350 && Math.abs(z.x - sagsX) < 40) {
      onoo = Math.max(0, onoo + (z.t === "🎁" ? 1 : -3));
      el("onoo").textContent = onoo;
      return false;
    }
    return z.y < 390;
  });
  g.font = "48px sans-serif";
  g.fillText("🧺", sagsX, 345);
  requestAnimationFrame(togloh);
}

// ===== Нууц бэлэг =====
const tuluguud = [
  "💰 Энэ жил санхүүгийн амжилт хүлээж байна!",
  "❤️ Дотны хүмүүстэйгээ олон сайхан мөч өнгөрүүлнэ.",
  "📚 Шинэ зүйл сурч, өөрийгөө гайхшруулна.",
  "✈️ Мартагдашгүй аялал таныг хүлээж байна.",
  "💻 Та гайхалтай программист болно!"
];
el("hairtsag").addEventListener("click", () => {
  el("tulug").textContent = tuluguud[Math.floor(Math.random() * tuluguud.length)];
  salyut(innerWidth / 2, innerHeight / 3);
});

// ===== Хөгжим: Jingle Bells =====
const notuud = [[659,1],[659,1],[659,2],[659,1],[659,1],[659,2],[659,1],[784,1],[523,1],[587,1],[659,4]];
let audio = null, timer = null;

function ayalguu() {
  let t = audio.currentTime;
  for (const [davtamj, urt] of notuud) {
    const o = audio.createOscillator(), v = audio.createGain();
    o.frequency.value = davtamj;
    v.gain.setValueAtTime(0.12, t);
    v.gain.exponentialRampToValueAtTime(0.001, t + urt * 0.22);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + urt * 0.22);
    t += urt * 0.24;
  }
  timer = setTimeout(ayalguu, (t - audio.currentTime + 0.6) * 1000);
}

el("hugjim").addEventListener("click", () => {
  if (audio) {
    clearTimeout(timer);
    audio.close();
    audio = null;
  } else {
    audio = new AudioContext();
    ayalguu();
  }
  el("hugjim").textContent = audio ? "🔊 Хөгжим" : "🔇 Хөгжим";
});

// ===== MySQL: оноо хадгалах, жагсаах =====
async function shildegHaruulah() {
  try {
    const hariu = await fetch("/onoo");
    if (!hariu.ok) throw new Error();
    const rows = await hariu.json();
    el("shildeg").replaceChildren(...rows.map(r => {
      const li = document.createElement("li");
      li.textContent = `${r.ner}: ${r.too}`;
      return li;
    }));
  } catch {
    el("shildeg").textContent = "Өгөгдлийн сантай холбогдсонгүй";
  }
}

async function onooHadgalah(too) {
  try {
    await fetch("/onoo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ner: el("ner").value.trim() || "Зочин", too })
    });
  } catch {
    console.log("Оноо хадгалагдсангүй");
  }
  shildegHaruulah();
}
shildegHaruulah();
