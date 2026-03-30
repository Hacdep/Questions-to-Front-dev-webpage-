// Cursor
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
document.querySelectorAll("button, .option").forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("big"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
});

// Quiz data
const questions = [
  {
    cat: "JavaScript",
    text: "Loop yozishda qaysi usulni afzal ko'rasiz?",
    opts: [
      {
        label: "for(let i=0; i<arr.length; i++) — klassik, tushuniladi",
        type: "A",
      },
      { label: "arr.forEach(cb) — clean, modern", type: "B" },
      { label: "arr.reduce() — qisqa va kuchli", type: "C" },
      { label: "while(true) — to'liq nazorat", type: "D" },
    ],
  },
  {
    cat: "CSS",
    text: "Layout yasashda birinchi o'ylaydiganingiz?",
    opts: [
      { label: "Flexbox — har doim ishonchli", type: "B" },
      { label: "CSS Grid — kuchli va aniq", type: "C" },
      { label: "position: absolute — tez hal", type: "D" },
      { label: "Tailwind class — hech nima o'ylama", type: "A" },
    ],
  },
  {
    cat: "Mindset",
    text: "Bug topildi, lekin sababi noma'lum. Nima qilasiz?",
    opts: [
      { label: "console.log hamma joyga — sinov-xato", type: "A" },
      { label: "Stack Overflow ochaman — birov ko'rgan", type: "B" },
      { label: "Tizimli debug — breakpoint, call stack", type: "C" },
      { label: "GPT so'rayman — 2025 da bu normal", type: "D" },
    ],
  },
  {
    cat: "JavaScript",
    text: "Promise yoki async/await?",
    opts: [
      { label: "Promise.then().catch() — aniq ko'rinadi", type: "C" },
      { label: "async/await — o'qish oson", type: "B" },
      { label: "Callback — eski amma ishonchli", type: "D" },
      { label: "Rxjs Observable — haqiqiy kuch shu", type: "A" },
    ],
  },
  {
    cat: "CSS",
    text: "Animatsiya qo'shish kerak. Qaysi yo'l?",
    opts: [
      { label: "CSS @keyframes — eng tezkor", type: "B" },
      { label: "transition property — sodda effektlar uchun", type: "A" },
      { label: "GSAP library — professional animatsiya", type: "C" },
      { label: "JS setInterval — to'liq nazorat", type: "D" },
    ],
  },
  {
    cat: "Kod uslubi",
    text: "Yozgan kodingiz qanday ko'rinishda bo'ladi?",
    opts: [
      { label: "Ko'p comment, hamma narsa tushuntirilib", type: "A" },
      { label: "Self-documenting — nom hamma narsani aytadi", type: "C" },
      { label: "Compact — minimum satr, maximum ma'no", type: "B" },
      { label: '"Ishlaydigan bo\'lsa bas" — comment kerak emas', type: "D" },
    ],
  },
  {
    cat: "JavaScript",
    text: "Yangi framework chiqdi. Siz nima qilasiz?",
    opts: [
      { label: "Tutorial ko'raman — keyin qaror beraman", type: "A" },
      { label: "Darhol o'rganaman — trend bo'lsa kerak", type: "D" },
      { label: "Hujjatni o'qiyman — asosini tushunaman", type: "C" },
      { label: "Kuzatib turaman — 1 yildan keyin stable bo'ladi", type: "B" },
    ],
  },
  {
    cat: "CSS",
    text: "Dark mode qo'shish kerak. Qanday qilasiz?",
    opts: [
      { label: "CSS variables + prefers-color-scheme", type: "C" },
      { label: "JS bilan class toggle — toggle button", type: "B" },
      { label: "filter: invert(1) — 1 satr yechim", type: "D" },
      { label: "Tailwind dark: prefix — tez va qulay", type: "A" },
    ],
  },
  {
    cat: "Mindset",
    text: "Deadline yaqin, kod mukammal emas. Nima qilasiz?",
    opts: [
      { label: "Ship qilaman — perfectionism dushman", type: "D" },
      { label: "Eng muhim qismni tuzatib ship", type: "B" },
      { label: "Deadline uzaytirish so'rayman — sifat muhim", type: "C" },
      { label: "Kechasi ishlab tugallayman", type: "A" },
    ],
  },
  {
    cat: "Umumiy",
    text: "Eng yaxshi kod qanday ko'rinishda bo'ladi?",
    opts: [
      { label: "Ishlaydigan kod — faqat shu muhim", type: "D" },
      { label: "O'qiladigan kod — team uchun", type: "B" },
      { label: "Test yozilgan kod — ishonchli", type: "C" },
      { label: "Qisqa kod — elegant yechim", type: "A" },
    ],
  },
];

// Answer keys (which answer is "most correct" per question)
const correctKeys = ["B", "B", "C", "B", "A", "C", "C", "C", "B", "C"];

const devTypes = {
  A: {
    emoji: "⚡",
    type: "The Hacker",
    color: "#ff4d6d",
    desc: `Siz <strong>tez va pragmatik</strong> developer siz. "Ishlaydimi? Zo'r!" — bu sizning falsafangiz. Hack va workaround sizning do'stingiz, lekin shu tezlik bilan ko'p narsani qilasiz. Stack Overflow va trial-error — sizning asosiy qurollaringiz.`,
    traits: [
      "Tez prototip",
      "Pragmatik",
      "Ijodkor",
      "Ship fast",
      "Problem solver",
    ],
  },
  B: {
    emoji: "🎨",
    type: "The Craftsman",
    color: "#e8ff47",
    desc: `Siz <strong>balansli va professional</strong> developer siz. Yaxshi kod yozasiz, team bilan ishlashni yaxshi ko'rasiz. Clean code, o'qiladigan nom, to'g'ri abstraction — bularni qadrlaydigan real-world developer siz.`,
    traits: [
      "Clean code",
      "Team player",
      "Best practices",
      "Maintainable",
      "Balanced",
    ],
  },
  C: {
    emoji: "🧠",
    type: "The Architect",
    color: "#47c6ff",
    desc: `Siz <strong>sistemali va chuqur fikrlovchi</strong> developer siz. Har bir qaror ortida sabab bor. Performance, scalability, design pattern — bular siz uchun muhim. Kod yozishdan oldin fikrlaysiz.`,
    traits: [
      "Systems thinker",
      "Performance",
      "Design patterns",
      "Scalable",
      "Deep diver",
    ],
  },
  D: {
    emoji: "🚀",
    type: "The Shipper",
    color: "#b47aff",
    desc: `Siz <strong>natijaga yo'nalgan</strong> developer siz. Mukammallik yo'lida turmaydigan, "done is better than perfect" deb ishonuvchi, tez va jasur harakatlanuvchi developer. Startup ruhida fikrlaysiz.`,
    traits: [
      "Move fast",
      "Result-oriented",
      "Bold decisions",
      "Startup mindset",
      "Action-first",
    ],
  },
};

let current = 0;
let answers = [];
let selected = null;

function startQuiz() {
  showScreen("screen-question");
  renderProgress();
  renderQuestion();
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => {
    s.classList.remove("active");
    s.style.display = "";
  });
  const el = document.getElementById(id);
  el.classList.add("active");
}

function renderProgress() {
  const wrap = document.getElementById("progress");
  wrap.innerHTML = "";
  questions.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className =
      "progress-dot" + (i < current ? " done" : i === current ? " active" : "");
    wrap.appendChild(dot);
  });
}

function renderQuestion() {
  const q = questions[current];
  selected = null;
  document.getElementById("btn-next").style.display = "none";
  document.getElementById("q-cat").textContent = "// " + q.cat;
  document.getElementById("q-count").textContent =
    current + 1 + " / " + questions.length;
  document.getElementById("q-num").textContent = String(current + 1).padStart(
    2,
    "0",
  );
  document.getElementById("q-text").textContent = q.text;
  document.getElementById("next-label").textContent =
    current === questions.length - 1 ? "Natijani ko'rish →" : "Keyingisi →";

  const opts = document.getElementById("options");
  opts.innerHTML = "";
  const keys = ["A", "B", "C", "D"];
  q.opts.forEach((opt, i) => {
    const btn = document.createElement("div");
    btn.className = "option";
    btn.innerHTML = `<div class="opt-key">${keys[i]}</div><div class="opt-label">${opt.label}</div>`;
    btn.addEventListener("mouseenter", () => cursor.classList.add("big"));
    btn.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    btn.onclick = () => selectOption(btn, opt.type, i);
    opts.appendChild(btn);
  });
}

function selectOption(btn, type, idx) {
  if (selected !== null) return;
  selected = { type, idx };
  document
    .querySelectorAll(".option")
    .forEach((o) => o.classList.remove("selected"));
  btn.classList.add("selected");
  document.getElementById("btn-next").style.display = "inline-flex";
}

function nextQuestion() {
  if (selected === null) return;
  answers.push(selected);
  current++;
  if (current >= questions.length) {
    showResult();
  } else {
    renderProgress();
    renderQuestion();
  }
}

function showResult() {
  // Count types
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  let correct = 0;
  answers.forEach((a, i) => {
    counts[a.type]++;
    if (a.type === correctKeys[i]) correct++;
  });

  // Find dominant type
  const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const result = devTypes[dominant];

  document.getElementById("r-emoji").textContent = result.emoji;
  document.getElementById("r-type").textContent = result.type;
  document.getElementById("r-type").style.color = result.color;
  document.getElementById("r-desc").innerHTML = result.desc;
  document.getElementById("r-score").textContent = correct;

  const traitsEl = document.getElementById("r-traits");
  traitsEl.innerHTML = "";
  result.traits.forEach((t) => {
    const span = document.createElement("div");
    span.className = "trait";
    span.textContent = "#" + t.toLowerCase().replace(/ /g, "_");
    span.style.borderColor = result.color + "44";
    traitsEl.appendChild(span);
  });

  renderProgress();
  showScreen("screen-result");
}

function restart() {
  current = 0;
  answers = [];
  selected = null;
  startQuiz();
}

function share() {
  const text = document.getElementById("r-type").textContent;
  if (navigator.share) {
    navigator.share({
      title: "Dev Type Quiz",
      text: `Men "${text}" developer man! Siz ham sinab ko'ring.`,
    });
  } else {
    navigator.clipboard?.writeText(
      `Men "${text}" developer man! Dev Type Quiz`,
    );
    alert("Clipboard ga ko'chirildi!");
  }
}
