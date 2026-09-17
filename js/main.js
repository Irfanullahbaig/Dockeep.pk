const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (header) {
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if ((link.getAttribute("href") || "").includes("#")) {
        setOpen(false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

const demo = document.querySelector("[data-demo]");
if (demo) {
  const body = demo.querySelector("[data-screen]");
  const steps = [...demo.querySelectorAll("[data-step]")];
  const hint = demo.querySelector("[data-hint]");
  const live = demo.querySelector("[data-live]");

  const docs = {
    car: [{ id: "reg", name: "Car registration", meta: "Toyota Corolla · 2021" }],
    bike: [{ id: "bike-reg", name: "Bike papers", meta: "Honda CD 70" }],
    id: [
      { id: "passport", name: "Passport", meta: "Expires 2029" },
      { id: "license", name: "Driving licence", meta: "Lahore" },
    ],
    medical: [{ id: "labs", name: "Lab report", meta: "Mar 2026" }],
    nid: [{ id: "cnic", name: "CNIC", meta: "National ID" }],
    insurance: [{ id: "health", name: "Health policy", meta: "Family cover" }],
    personal: [{ id: "degree", name: "Degree", meta: "PDF" }],
  };

  const cats = [
    { id: "car", name: "Car", icon: "🚗" },
    { id: "bike", name: "Bike", icon: "🏍️" },
    { id: "id", name: "ID", icon: "🪪" },
    { id: "medical", name: "Medical", icon: "🏥" },
    { id: "nid", name: "National ID", icon: "🪪" },
    { id: "insurance", name: "Insurance", icon: "🛡️" },
  ];

  let click = 0;
  let category = null;

  const setStep = (n) => {
    click = n;
    steps.forEach((el, i) => {
      el.classList.toggle("is-active", i === n);
      el.classList.toggle("is-done", i < n);
    });
  };

  const announce = (text) => {
    if (live) live.textContent = text;
  };

  const iconFor = (id) => cats.find((c) => c.id === id)?.icon ?? "📄";

  const renderOpen = () => {
    setStep(0);
    hint.textContent = "Click 1 — open DocKeep.";
    body.innerHTML = `
      <div class="phone-appbar demo-open">
        <svg class="brand-mark" viewBox="0 0 32 32" width="48" height="48" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#165A4A"/>
          <path d="M10 9.5h8.2L22 13.2V22.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 10 22.5v-13A1.5 1.5 0 0 1 11.5 8" stroke="#C5E8D6" stroke-width="1.6" stroke-linejoin="round" fill="none"/>
          <path d="M18 9.5V13h4" stroke="#C5E8D6" stroke-width="1.6" stroke-linejoin="round" fill="none"/>
        </svg>
        <p><strong>DocKeep</strong>Your documents, on this phone.</p>
        <button class="btn btn-mint" type="button" data-open>Open</button>
      </div>
    `;
    body.querySelector("[data-open]").addEventListener("click", renderHome);
    announce("Open DocKeep to start.");
  };

  const renderHome = () => {
    setStep(1);
    hint.textContent = "Click 2 — pick a category. Try National ID.";
    body.innerHTML = `
      <div class="phone-appbar">
        <svg class="brand-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#165A4A"/>
          <path d="M10 9.5h8.2L22 13.2V22.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 10 22.5v-13A1.5 1.5 0 0 1 11.5 8" stroke="#C5E8D6" stroke-width="1.6" stroke-linejoin="round" fill="none"/>
        </svg>
        <p><strong>DocKeep</strong>Keep your important documents in one place.</p>
      </div>
      <div class="mini-stats">
        <div class="mini-stat"><b>7</b><span>Total documents</span></div>
        <div class="mini-stat"><b>0</b><span>Expiring soon</span></div>
      </div>
      <div class="mini-grid">
        ${cats
          .map(
            (cat) => `
          <button class="mini-cat" type="button" data-cat="${cat.id}">
            <span aria-hidden="true">${cat.icon}</span>
            <strong>${cat.name}</strong>
          </button>`
          )
          .join("")}
      </div>
    `;
    body.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => renderCategory(btn.dataset.cat));
    });
    announce("Choose a category.");
  };

  const renderCategory = (id) => {
    category = id;
    setStep(2);
    const list = docs[id] ?? [];
    const name = cats.find((c) => c.id === id)?.name ?? "Documents";
    hint.textContent = "Click 3 — open the document you need.";
    body.innerHTML = `
      <div class="screen-title">
        <button class="back" type="button" data-back aria-label="Back to categories">←</button>
        <strong>${name}</strong>
      </div>
      <div class="mini-grid" style="grid-template-columns:1fr">
        ${list
          .map(
            (doc) => `
          <button class="mini-doc" type="button" data-doc="${doc.id}">
            <strong>${doc.name}</strong>
            <span>${doc.meta}</span>
          </button>`
          )
          .join("")}
      </div>
    `;
    body.querySelector("[data-back]").addEventListener("click", renderHome);
    body.querySelectorAll("[data-doc]").forEach((btn) => {
      btn.addEventListener("click", () => renderDoc(btn.dataset.doc));
    });
    announce(`${name} documents.`);
  };

  const renderDoc = (id) => {
    setStep(3);
    const doc = Object.values(docs)
      .flat()
      .find((item) => item.id === id);
    hint.textContent = "Click 4 — that’s it. Share it, show it, or save a copy.";
    body.innerHTML = `
      <div class="screen-title">
        <button class="back" type="button" data-back aria-label="Back to documents">←</button>
        <strong>Document</strong>
      </div>
      <article class="doc-sheet">
        <span class="doc-badge">On this device</span>
        <h3>${doc.name}</h3>
        <p>${doc.meta}</p>
        <p style="margin-top:1rem">Ready to show — no signal required.</p>
        <button class="btn btn-forest" type="button" data-reset style="margin-top:1.2rem;width:100%">Find another</button>
      </article>
    `;
    body.querySelector("[data-back]").addEventListener("click", () => renderCategory(category));
    body.querySelector("[data-reset]").addEventListener("click", renderOpen);
    announce(`${doc.name} is ready. Four clicks.`);
  };

  renderOpen();
}
