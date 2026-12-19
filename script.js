const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }),
);
document.querySelector("#year").textContent = new Date().getFullYear();

// Progressive enhancement: content remains visible without JavaScript.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reduced.matches && "IntersectionObserver" in window) {
  const items = document.querySelectorAll(
    ".section-head,.feature,.industry-grid article,.steps article,.faq details,.showcase-shell,.cta",
  );
  items.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--delay", `${(i % 3) * 85}ms`);
  });
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.08 },
  );
  items.forEach((el) => observer.observe(el));
  document.body.classList.add("reveal-ready");
}
let pending = false;
function updateScroll() {
  const root = document.documentElement;
  const extent = root.scrollHeight - innerHeight;
  document.querySelector(".reading-progress").style.transform =
    `scaleX(${extent > 0 ? Math.min(1, scrollY / extent) : 0})`;
  pending = false;
}
addEventListener(
  "scroll",
  () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateScroll);
    }
  },
  { passive: true },
);
updateScroll();
if ("IntersectionObserver" in window) {
  const navLinks = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting)
          navLinks.forEach((a) =>
            a.classList.toggle("active", a.hash === "#" + e.target.id),
          );
      }),
    { rootMargin: "-20% 0px -60% 0px" },
  );
  navLinks.forEach((a) => {
    const section = document.querySelector(a.hash);
    if (section) spy.observe(section);
  });
}
if (!reduced.matches && matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".feature").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }),
  );
}
const previews = {
  schedule: {
    label: "MONDAY / YOUR WORKSPACE",
    title: "Your schedule",
    metrics: [
      ["Appointments", "08"],
      ["Available slots", "04"],
    ],
    rows: [
      ["10:00", "Hair color & styling", "Confirmed"],
      ["12:30", "Cut & blow-dry", "Confirmed"],
      ["15:00", "Signature manicure", "Upcoming"],
    ],
  },
  customers: {
    label: "CUSTOMERS / YOUR WORKSPACE",
    title: "Your customers",
    metrics: [
      ["Customer records", "128"],
      ["New this month", "12"],
    ],
    rows: [
      ["SH", "Sarah Haddad", "Returning"],
      ["MK", "Maria Khoury", "New"],
      ["AM", "Alex Mansour", "Returning"],
    ],
  },
  finance: {
    label: "FINANCES / YOUR WORKSPACE",
    title: "Your finances",
    metrics: [
      ["Revenue", "$240"],
      ["Expenses", "$65"],
    ],
    rows: [
      ["Income", "Hair color & styling", "$120"],
      ["Income", "Cut & blow-dry", "$120"],
      ["Expense", "Salon supplies", "$65"],
    ],
  },
};
const tabs = [...document.querySelectorAll(".demo-tab")];
tabs.forEach((btn) =>
  btn.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.toggle("active", t === btn);
      t.setAttribute("aria-pressed", String(t === btn));
    });
    const d = previews[btn.dataset.demo];
    const content = document.querySelector("#demo-content");
    content.innerHTML = `<div class="demo-kicker">${d.label}</div><h3>${d.title}</h3><div class="demo-metrics">${d.metrics.map(([l, v]) => `<div><small>${l}</small><strong>${v}</strong></div>`).join("")}</div>${d.rows.map(([a, b, c]) => `<div class="demo-row"><span>${a}</span><b>${b}</b><em>${c}</em></div>`).join("")}`;
    content.classList.remove("demo-change");
    void content.offsetWidth;
    content.classList.add("demo-change");
  }),
);
