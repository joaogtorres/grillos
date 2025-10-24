// Theme toggle with localStorage
const root = document.documentElement;
const toggleBtn = document.getElementById("themeToggle");
const themeKey = "grillos-theme";

function applyTheme(t) {
  if (t === "dark") {
    root.setAttribute("data-theme", "dark");
    toggleBtn.textContent = "Modo claro";
  } else {
    root.removeAttribute("data-theme");
    toggleBtn.textContent = "Modo escuro";
  }
}
const saved = localStorage.getItem(themeKey);
if (saved) {
  applyTheme(saved);
}
toggleBtn.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(themeKey, next);
});

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));

// Smooth scroll close mobile menu on link click
document
  .querySelectorAll("#mobileMenu a")
  .forEach((a) =>
    a.addEventListener("click", () => mobileMenu.classList.remove("open"))
  );

// Filters (menu)
const filters = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach((c) => {
      c.style.display = f === "all" || c.dataset.cat === f ? "flex" : "none";
    });
  })
);

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Order modal
const orderModal = document.getElementById("orderModal");
const orderBtnA = document.getElementById("orderNow");
document.querySelectorAll('a[href="#pedido"]').forEach((el) =>
  el.addEventListener("click", (ev) => {
    ev.preventDefault();
    orderModal.showModal();
  })
);

function simulateOrder() {
  const cat = document.getElementById("orderCategory").value;
  const qty = parseInt(document.getElementById("orderQty").value || "1", 10);
  const obs = document.getElementById("orderObs").value.trim();
  const priceMap = { classicas: 28.9, fit: 31.9, vegetarianas: 27.9 };
  const subtotal = priceMap[cat] * qty;
  const fee = 5.9;
  const total = subtotal + fee;
  alert(
    `Resumo do pedido (fictício)\n\nCategoria: ${cat}\nQuantidade: ${qty}\nSubtotal: R$ ${subtotal.toFixed(
      2
    )}\nTaxa: R$ ${fee.toFixed(2)}\nTotal: R$ ${total.toFixed(
      2
    )}\n\nObservações: ${obs || "—"}`
  );
}

function simulateSend() {
  alert("Mensagem enviada! Obrigado por falar com a Grillo's.");
}
