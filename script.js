const compliments = [
  "Sunteti frumoase, puternice si de neinlocuit.",
  "Aduceti lumina, curaj si inspiratie in fiecare zi.",
  "Nivelul vostru de super-puteri este impresionant.",
  "Fara voi, lumea ar fi cu mult mai plictisitoare.",
  "Astazi este despre voi si despre tot ce faceti minunat.",
  "Respect maxim pentru energia voastra.",
];

const complimentText = document.getElementById("compliment-text");
const dotsContainer = document.getElementById("dots");
const openSurpriseBtn = document.getElementById("open-surprise");
const officialCard = document.getElementById("official-card");
const catImage = document.getElementById("cat-image");
const cuteText = document.getElementById("cute-text");
const apiRefreshBtn = document.getElementById("api-refresh");

let complimentIndex = 0;

function setupDots() {
  compliments.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = i === 0 ? "dot active" : "dot";
    dotsContainer.appendChild(dot);
  });
}

function renderCompliment(index) {
  complimentText.textContent = compliments[index];
  const dots = dotsContainer.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function startCarousel() {
  renderCompliment(0);
  setInterval(() => {
    complimentIndex = (complimentIndex + 1) % compliments.length;
    renderCompliment(complimentIndex);
  }, 3600);
}

function loadCatImage() {
  const cacheBuster = Date.now();
  catImage.src = `https://cataas.com/cat?width=800&height=600&t=${cacheBuster}`;
}

async function loadCuteThing() {
  const localFallbacks = [
    "Pisicile clipesc lent cand au incredere in tine.",
    "Un catel fericit da din coada chiar si in somn.",
    "Imbratisarile reduc stresul si cresc buna dispozitie.",
  ];

  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) throw new Error("Cute API failed");
    const data = await response.json();
    cuteText.textContent = data.fact || localFallbacks[0];
  } catch (_) {
    cuteText.textContent =
      localFallbacks[Math.floor(Math.random() * localFallbacks.length)];
  }
}

async function loadDynamicContent() {
  loadCatImage();
  cuteText.textContent = "Se cauta ceva dragut...";
  await loadCuteThing();
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

openSurpriseBtn.addEventListener("click", () => {
  officialCard.scrollIntoView({ behavior: "smooth", block: "start" });
});

apiRefreshBtn.addEventListener("click", () => {
  loadDynamicContent();
});

setupDots();
startCarousel();
setupReveal();
loadDynamicContent();
