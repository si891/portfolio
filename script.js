alert("hello sir, this is my portfolio");
// ======================================
// 1. TYPING ANIMATION
// ======================================

const typingElement = document.getElementById("typing");

const words = [
    "Web Developer",
    "Python Programmer",
    "Creative Coder",
    "Future Developer"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typingEffect() {
    if (!typingElement) return;

    const currentWord = words[wordIndex];

    typingElement.textContent =
        currentWord.substring(0, letterIndex);

    if (!deleting) {
        letterIndex++;

        if (letterIndex > currentWord.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }
    } else {
        letterIndex--;

        if (letterIndex <= 0) {
            letterIndex = 0;
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typingEffect, deleting ? 55 : 110);
}

typingEffect();


// ======================================
// 2. DARK AND LIGHT THEME
// ======================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight =
        document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "☾" : "☀";

    themeBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

});


// ======================================
// 3. MOBILE NAVIGATION
// ======================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    menuBtn.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";

    });

});


// ======================================
// 4. NAVBAR SCROLL EFFECT
// ======================================

const navbar = document.querySelector(".navbar");

function updateNavbar() {

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 40
    );

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


// ======================================
// 5. SCROLL REVEAL ANIMATIONS
// ======================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ======================================
// 6. BLUE PARTICLE BACKGROUND
// ======================================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

const mouse = {
    x: null,
    y: null
};

const particleCount = 90;

function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    createParticles();

}

function createParticles() {

    particles = [];

    for (let i = 0; i < particleCount; i++) {

        particles.push({

            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,

            size: Math.random() * 2 + 0.5,

            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5

        });

    }

}


// Mouse position

window.addEventListener("mousemove", event => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

window.addEventListener("mouseout", event => {

    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }

});


// Draw particles

function drawParticles() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach(particle => {

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > window.innerWidth) {
            particle.speedX *= -1;
        }

        if (particle.y < 0 || particle.y > window.innerHeight) {
            particle.speedY *= -1;
        }

        // Mouse interaction

        if (mouse.x !== null) {

            const dx = particle.x - mouse.x;
            const dy = particle.y - mouse.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100 && distance > 0) {

                particle.x += (dx / distance) * 1.2;
                particle.y += (dy / distance) * 1.2;

            }

        }

        // Draw glowing dot

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#35aaff";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#008cff";

        ctx.fill();

        ctx.shadowBlur = 0;

    });


    // Connect nearby dots

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 125) {

                ctx.beginPath();

                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                ctx.strokeStyle =
                    `rgba(0, 140, 255, ${0.35 * (1 - distance / 125)})`;

                ctx.lineWidth = 0.6;

                ctx.stroke();

            }

        }

    }

}


// Animation loop

let animationFrame;

function animateParticles() {

    drawParticles();

    animationFrame = requestAnimationFrame(animateParticles);

}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);


// Pause animation when the browser tab is hidden

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        cancelAnimationFrame(animationFrame);

    } else {

        cancelAnimationFrame(animationFrame);
        animateParticles();

    }

});


// ======================================
// 7. CURRENT YEAR IN FOOTER
// ======================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ======================================
// 8. SMOOTH NAVIGATION
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ======================================
// 9. CONSOLE MESSAGE
// ======================================

console.log(
    "%c PORTFOLIO LOADED SUCCESSFULLY ",
    "background:#007bff;color:white;padding:12px;font-size:15px;"
);

