const hamburger = document.querySelector(".toggle-btn");
const toggler = document.querySelector("#icon");
hamburger.addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("expand");
  toggler.classList.toggle("fa-circle-chevron-right");
  toggler.classList.toggle("fa-circle-chevron-left");
});
