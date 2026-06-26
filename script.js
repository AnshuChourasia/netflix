const navbar = document.querySelector("#navbar");
const faqItems = document.querySelectorAll(".faq-item");
const revealTargets = document.querySelectorAll(".reveal");
const emailForms = document.querySelectorAll(".email-form");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

faqItems.forEach((item) => {
  const button = item.querySelector("button");
  button.addEventListener("click", () => {
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) otherItem.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -70px 0px",
  }
);

revealTargets.forEach((target) => revealObserver.observe(target));

emailForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    const originalText = button.innerHTML;
    button.innerHTML = 'Ready <i class="fa-solid fa-check"></i>';
    setTimeout(() => {
      button.innerHTML = originalText;
      form.reset();
    }, 1800);
  });
});
