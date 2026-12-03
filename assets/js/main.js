// Theme toggle (dark by default; remembers the visitor's choice)
document.getElementById("theme-toggle").addEventListener("click", function () {
  var dark = document.body.classList.toggle("dark");
  localStorage.setItem("pref-theme", dark ? "dark" : "light");
});

// Footer year
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
