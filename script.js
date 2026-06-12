
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a nav item

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


// ==========================
// ACTIVE NAVIGATION LINK
// ==========================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }

    });

});


// ==========================
// TYPING ANIMATION
// ==========================

const typingText = document.querySelector(".typing-text");

const roles = [
    "Frontend Developer",
    "Computer Science Student",
    "Java Programmer",
    "Problem Solver",
    "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex === roles.length) {
                roleIndex = 0;
            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// ==========================
// SCROLL REVEAL ANIMATION
// ==========================

const revealElements = document.querySelectorAll(
    ".card, .profile-card, .project-card, .contact-box"
);

function reveal() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform =
                "translateY(0px)";
        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(40px)";

    element.style.transition =
        "all 0.8s ease";

});

window.addEventListener("scroll", reveal);

reveal();


// ==========================
// NAVBAR SHADOW ON SCROLL
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 5px 25px rgba(0,0,0,0.4)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


// ==========================
// PROFILE IMAGE FLOAT EFFECT
// ==========================

const profileImage =
    document.querySelector(".hero-image img");

if (profileImage) {

    let position = 0;

    setInterval(() => {

        position =
            position === 0 ? 10 : 0;

        profileImage.style.transform =
            `translateY(${position}px)`;

    }, 2000);

}


// ==========================
// SMOOTH PAGE LOAD
// ==========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});


// ==========================
// CONSOLE MESSAGE
// ==========================

console.log(
    "Portfolio Designed By Gudipalli Lakshmi Chaitanya 🚀"
);

