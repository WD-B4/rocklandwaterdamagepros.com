(function () {
  var BREAKPOINT = 900;
  var toggle = document.querySelector(".navtoggle");
  var nav = document.querySelector(".mainnav");
  if (!toggle || !nav) { return; }
  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  }
  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setOpen(false); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BREAKPOINT) { setOpen(false); }
  });
})();
