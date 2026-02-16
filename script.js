document.addEventListener("DOMContentLoaded", function () {
  const profileCard = document.getElementById("profileCard");
  const flipButtons = document.querySelectorAll(".flip-btn");

  flipButtons.forEach((button) => {
    button.addEventListener("click", function () {
      profileCard.classList.toggle("flipped");
    });
  });
});
