const menu = document.querySelector("#nav");
const toggle = document.querySelector("#toggle");
const mobile = matchMedia("(max-width: 760px)");
function setMenu(open) {
  toggle.hidden = !mobile.matches;
  menu.hidden = mobile.matches && !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close ×" : "Menu ☰";
}
setMenu(false);
mobile.addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobile.matches && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (e) => {
  if (toggle.contains(e.target)) setMenu(menu.hidden);
  else if (mobile.matches) setMenu(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header") && mobile.matches) setMenu(false);
});
const study = document.querySelector("#study");
document.querySelector("#read").addEventListener("click", () => {
  study.open = true;
});
function showStudy() {
  if (location.hash === "#study") study.open = true;
}
showStudy();
window.addEventListener("hashchange", showStudy);
