
const revealElements = document.querySelectorAll(
  ".domain-card, .project-card, .timeline-item, .skill-group"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});

// Subtle interactive hover movement on project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// Friendly console easter egg
console.log(
  "%cHey, curious mind! ✳",
  "color:#8b4dff;font-size:20px;font-weight:bold"
);
console.log("Welcome to Sparshika's little corner of the internet.");
document.addEventListener("contextmenu", function(e) {
  if (e.target.closest(".profile-picture")) {
    e.preventDefault();
  }
});
