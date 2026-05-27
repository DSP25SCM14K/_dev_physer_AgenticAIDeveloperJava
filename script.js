const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealElements = document.querySelectorAll(".reveal");
if (prefersReducedMotion) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -28px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
}

const focuses = [
  "Spring Boot agent services",
  "vector and graph retrieval",
  "LangGraph orchestration",
  "OAuth2 tool boundaries",
  "observable RAG runtime"
];
const typedText = document.querySelector("#typed-text");
let focusIndex = 0;
let characterIndex = focuses[0].length;
let deleting = true;

function typeFocus() {
  if (!typedText || prefersReducedMotion) return;
  const phrase = focuses[focusIndex];
  typedText.textContent = phrase.slice(0, characterIndex);
  if (deleting) {
    characterIndex -= 1;
    if (characterIndex <= 0) {
      deleting = false;
      focusIndex = (focusIndex + 1) % focuses.length;
      window.setTimeout(typeFocus, 280);
      return;
    }
    window.setTimeout(typeFocus, 34);
    return;
  }
  characterIndex += 1;
  if (characterIndex > focuses[focusIndex].length) {
    deleting = true;
    window.setTimeout(typeFocus, 1500);
    return;
  }
  window.setTimeout(typeFocus, 54);
}

if (typedText && !prefersReducedMotion) {
  window.setTimeout(typeFocus, 1250);
}

const counterElements = document.querySelectorAll("[data-count]");
function renderCounter(element, progress) {
  const value = Number(element.dataset.count);
  const decimals = Number(element.dataset.decimals || 0);
  const suffix = element.dataset.suffix || "";
  element.textContent = `${(value * progress).toFixed(decimals)}${suffix}`;
}

if (prefersReducedMotion) {
  counterElements.forEach((element) => renderCounter(element, 1));
} else {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const startedAt = performance.now();
        const duration = 1050;
        const tick = (now) => {
          const elapsed = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          renderCounter(element, eased);
          if (elapsed < 1) window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
        counterObserver.unobserve(element);
      });
    },
    { threshold: 0.45 }
  );
  counterElements.forEach((element) => counterObserver.observe(element));
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".project").forEach((project) => {
      const show = selected === "all" || project.dataset.tags.split(" ").includes(selected);
      project.classList.toggle("hidden", !show);
    });
  });
});

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");
if (hero && heroImage && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroImage.style.transform = `scale(1.045) translate(${x * -9}px, ${y * -6}px)`;
  });
  hero.addEventListener("pointerleave", () => {
    heroImage.style.transform = "scale(1.035)";
  });
}
