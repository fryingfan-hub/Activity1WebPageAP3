// Loader
window.addEventListener("load", () => {
    document.getElementById("loader")?.remove();
});

// Navbar Shrink
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("shrink", window.scrollY > 80);
});

// Hamburger Menu
document.getElementById("hamburger")?.addEventListener("click", () => {
    document.getElementById("navLinks")?.classList.toggle("show");
});

// Reveal Animation
function reveal() {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 120) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// Scroll Top Button
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

scrollBtn?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});