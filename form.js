const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});