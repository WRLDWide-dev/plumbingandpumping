const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav_links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});
