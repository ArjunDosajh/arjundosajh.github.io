// Theme toggle (dark by default; remembers the visitor's choice)
document.getElementById("theme-toggle").addEventListener("click", function () {
  var dark = document.body.classList.toggle("dark");
  localStorage.setItem("pref-theme", dark ? "dark" : "light");
});

// Go-to-top button
var topLink = document.getElementById("top-link");
function onScroll() {
  var y = document.documentElement.scrollTop || document.body.scrollTop;
  topLink.classList.toggle("visible", y > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Highlight the menu item for the section currently in view
var menuLinks = Array.prototype.slice.call(
  document.querySelectorAll('#menu a[href^="#"]')
);
if ("IntersectionObserver" in window && menuLinks.length) {
  var byId = {};
  menuLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          menuLinks.forEach(function (a) { a.classList.remove("active"); });
          byId[entry.target.id].classList.add("active");
        }
      });
    },
    { rootMargin: "-30% 0px -65% 0px" }
  );
  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// Footer year
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
