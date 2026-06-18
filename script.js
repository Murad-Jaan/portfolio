/* =====================================================
   CYBER PORTFOLIO TEMPLATE
   MAIN JAVASCRIPT
===================================================== */

/* ==========================================
   AOS INIT
========================================== */

AOS.init({
    duration: 1000,
    once: true
});

/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const loaderBar = document.querySelector(".loader-bar span");

    loaderBar.style.width = "100%";

    setTimeout(() => {

        gsap.to(loader, {
            opacity: 0,
            duration: 0.8,
            onComplete: () => {
                loader.style.display = "none";
            }
        });

    }, 1200);

});

/* ==========================================
   HERO GSAP ANIMATION
========================================== */

gsap.from(".hero-tag", {
    y: 40,
    opacity: 0,
    duration: 1
});

gsap.from(".hero h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: .2
});

gsap.from(".typing-wrapper", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: .4
});

gsap.from(".hero-buttons", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: .6
});

gsap.from(".hero-image-container", {
    scale: .8,
    opacity: 0,
    duration: 1.4,
    delay: .5
});

/* ==========================================
   TYPING EFFECT
========================================== */

const words = [
    "Web Security",
    "Linux",
    "Networking",
    "Python",
    "CTF Player",
    "TryHackMe",
    "OWASP Top 10",
    "Bug Hunting"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();

/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

const progressBar =
    document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";
});

/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");
    }
});

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 600) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* ==========================================
   CUSTOM CURSOR
========================================== */

const dot =
    document.querySelector(".cursor-dot");

const outline =
    document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {

    const x = e.clientX;
    const y = e.clientY;

    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;

    outline.animate({
        left: `${x}px`,
        top: `${y}px`
    }, {
        duration: 150,
        fill: "forwards"
    });
});

/* ==========================================
   CURSOR HOVER EFFECT
========================================== */

const links =
    document.querySelectorAll(
        "a, button, .skill-card, .project-card"
    );

links.forEach(link => {

    link.addEventListener("mouseenter", () => {

        outline.style.width = "60px";
        outline.style.height = "60px";

    });

    link.addEventListener("mouseleave", () => {

        outline.style.width = "35px";
        outline.style.height = "35px";

    });

});

/* ==========================================
   HERO FLOATING EFFECT
========================================== */

gsap.to(".hero-image-container", {

    y: 20,

    repeat: -1,

    yoyo: true,

    duration: 3,

    ease: "power1.inOut"

});

/* ==========================================
   PARALLAX EFFECT
========================================== */

document.addEventListener("mousemove", (e) => {

    const image =
        document.querySelector(".hero-image-container");

    const x =
        (window.innerWidth / 2 - e.pageX) / 40;

    const y =
        (window.innerHeight / 2 - e.pageY) / 40;

    image.style.transform =
        `translate(${x}px, ${y}px)`;
});

/* ==========================================
   PROJECT FILTER
========================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projects =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        projects.forEach(project => {

            if (
                filter === "all" ||
                project.classList.contains(filter)
            ) {

                project.style.display = "grid";

            } else {

                project.style.display = "none";
            }

        });

    });

});

/* ==========================================
   GSAP SECTION REVEALS
========================================== */

gsap.utils.toArray(".section").forEach(section => {

    gsap.from(section, {

        opacity: 0,

        y: 80,

        duration: 1,

        scrollTrigger: {

            trigger: section,

            start: "top 80%"
        }

    });

});

/* ==========================================
   TIMELINE ANIMATION
========================================== */

gsap.utils.toArray(".timeline-item").forEach(item => {

    gsap.from(item, {

        opacity: 0,

        x: -50,

        duration: .8,

        scrollTrigger: {

            trigger: item,

            start: "top 85%"
        }

    });

});

/* ==========================================
   CERTIFICATE HOVER
========================================== */

document
.querySelectorAll(".certificate-card")
.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const rotateY =
            (x / rect.width - 0.5) * 10;

        const rotateX =
            -(y / rect.height - 0.5) * 10;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";
    });

});

/* ==========================================
   PARTICLES.JS
========================================== */

particlesJS("particles-js", {

    particles: {

        number: {
            value: 60
        },

        color: {
            value: "#6cff00"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.15
        },

        size: {
            value: 2
        },

        move: {
            enable: true,
            speed: 1
        }

    },

    interactivity: {

        events: {

            onhover: {
                enable: true,
                mode: "grab"
            }

        }

    }

});

/* ==========================================
   MOBILE MENU
========================================== */

const mobileMenu =
    document.querySelector(".mobile-menu");

const navLinks =
    document.querySelector(".nav-links");

mobileMenu.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* ==========================================
   OPTIONAL SKILL COUNTERS
========================================== */

const skillCards =
    document.querySelectorAll(".skill-card");

skillCards.forEach((card, index) => {

    gsap.from(card, {

        scale: .8,

        opacity: 0,

        duration: .5,

        delay: index * .1,

        scrollTrigger: {

            trigger: card,

            start: "top 90%"
        }

    });

});

/* ==========================================
   SMOOTH PROJECT ENTRANCE
========================================== */

gsap.utils.toArray(".project-card")
.forEach(card => {

    gsap.from(card, {

        opacity: 0,

        y: 100,

        duration: 1,

        scrollTrigger: {

            trigger: card,

            start: "top 80%"
        }

    });

});