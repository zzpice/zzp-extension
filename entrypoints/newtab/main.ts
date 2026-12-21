const openHome = () => window.location.replace("https://zzp.moe/");

if (navigator.onLine) {
  openHome();
} else {
  document.querySelector("p")!.hidden = false;
  window.addEventListener("online", openHome, { once: true });
}
