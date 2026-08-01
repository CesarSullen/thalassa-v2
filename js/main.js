const menuToggle = document.getElementById("menu-toggle");
const navOverlay = document.getElementById("nav-overlay");

function toggleMenu() {
	const isOpen = navOverlay.classList.toggle("open");
	menuToggle.classList.toggle("open", isOpen);
	menuToggle.setAttribute("aria-expanded", String(isOpen));
}
menuToggle.addEventListener("click", toggleMenu);

document.querySelectorAll(".nav-overlay-link").forEach((link) => {
	link.addEventListener("click", () => {
		if (navOverlay.classList.contains("open")) toggleMenu();
	});
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && navOverlay.classList.contains("open")) {
		toggleMenu();
	}
});

const track = document.getElementById("testimonialTrack");
const slides = track.querySelectorAll(".testimonial");
const dotsContainer = document.getElementById("testimonialDots");
const prevBtn = document.getElementById("testimonialPrev");
const nextBtn = document.getElementById("testimonialNext");
const slider = document.getElementById("testimonialSlider");

let current = 0;
let autoplayId = null;

slides.forEach((_, i) => {
	const dot = document.createElement("button");
	dot.type = "button";
	dot.className = "testimonial-dot";
	dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
	dot.addEventListener("click", () => goTo(i));
	dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll(".testimonial-dot");
dots[0].classList.add("active");

function goTo(index) {
	slides[current].classList.remove("active");
	dots[current].classList.remove("active");
	current = (index + slides.length) % slides.length;
	slides[current].classList.add("active");
	dots[current].classList.add("active");
}

function startAutoplay() {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	autoplayId = setInterval(() => goTo(current + 1), 10000);
}
function stopAutoplay() {
	clearInterval(autoplayId);
}

startAutoplay();

nextBtn.addEventListener("click", () => {
	stopAutoplay();
	goTo(current + 1);
});
prevBtn.addEventListener("click", () => {
	stopAutoplay();
	goTo(current - 1);
});
slider.addEventListener("mouseenter", stopAutoplay);
slider.addEventListener("mouseleave", startAutoplay);
slider.addEventListener("focusin", stopAutoplay);
slider.addEventListener("focusout", startAutoplay);
