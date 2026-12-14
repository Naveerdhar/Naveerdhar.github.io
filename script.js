// Portfolio site behaviour: footer year + active nav highlighting.
document.getElementById("year").textContent = new Date().getFullYear();

const links = document.querySelectorAll("nav ul a");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.style.color = a.getAttribute("href") === "#" + entry.target.id ? "#22d3ee" : "");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach(s => observer.observe(s));
