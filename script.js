// Mobile navigation menu
const menuButton = document.querySelector(".menu");
const navigationLinks = document.querySelector(".links");

menuButton.addEventListener("click", function () {
  navigationLinks.classList.toggle("open");
});

// Close the menu after a navigation link is selected
document.querySelectorAll(".links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navigationLinks.classList.remove("open");
  });
});
