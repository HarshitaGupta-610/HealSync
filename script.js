function filterDoctors() {
  const specialty = document.getElementById("specialty").value;
  const cards = document.querySelectorAll(".doctor-card");
  cards.forEach(card => {
    card.style.display = (specialty === "all" || card.dataset.specialty === specialty) ? "block" : "none";
  });
}

function bookDoctor() {
  window.location.href = "confirm.html";
}
