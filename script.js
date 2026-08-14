// ========================================
// PORTFOLIO JAVASCRIPT
// Shailaja G R Portfolio
// ========================================

// ===============================
// Loader Animation
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const portfolio = document.getElementById("portfolio");
    const enterBtn = document.getElementById("enter");

    if (loader && portfolio && enterBtn) {

        enterBtn.addEventListener("click", () => {

            loader.style.opacity = "0";

            loader.style.transition = "1s";

            setTimeout(() => {

                loader.style.display = "none";

                portfolio.style.display = "block";

                startTyping();

            }, 1000);

        });

    } else {

        startTyping();

    }

});


// ===============================
// Typing Animation
// ===============================

const roles = [
    "Java Full Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Python Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const roleElement = document.querySelector(".hero-left h2");

function typeEffect() {

    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        roleElement.textContent =
            currentRole.substring(0, charIndex++);

    } else {

        roleElement.textContent =
            currentRole.substring(0, charIndex--);

    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentRole.length + 1) {

        deleting = true;

        speed = 1500;

    }

    if (deleting && charIndex === 0) {

        deleting = false;

        roleIndex++;

        if (roleIndex >= roles.length) {

            roleIndex = 0;

        }

    }

    setTimeout(typeEffect, speed);

}

function startTyping() {

    if (roleElement) {

        typeEffect();

    }

}


// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ===============================
// Active Navbar
// ===============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 200;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// Scroll Reveal Animation
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(
"section,.skill-card,.project-card,.certificate-card,.achievement-card,.timeline-item,.hire-card"
).forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});
// ===============================
// Scroll To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===============================
// Floating Background Particles
// ===============================

function createParticles() {

    for (let i = 0; i < 40; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "vw";

        particle.style.top = Math.random() * 100 + "vh";

        particle.style.animationDuration =
            (Math.random() * 8 + 5) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        document.body.appendChild(particle);

    }

}

createParticles();


// ===============================
// Counter Animation
// ===============================

const counters = document.querySelectorAll(".counter-card h2");

const speed = 100;

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = parseInt(counter.innerText);

            let count = 0;

            const update = () => {

                if (count < target) {

                    count++;

                    counter.innerText = count + "+";

                    setTimeout(update, speed);

                } else {

                    counter.innerText = target + "+";

                }

            };

            update();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


// ===============================
// Skill Card Hover Effect
// ===============================

const skills = document.querySelectorAll(".skill-card");

skills.forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.transform = "translateY(-12px) scale(1.05)";

    });

    skill.addEventListener("mouseleave", () => {

        skill.style.transform = "translateY(0px) scale(1)";

    });

});


// ===============================
// Project Card Animation
// ===============================

const projects = document.querySelectorAll(".project-card");

projects.forEach(project => {

    project.addEventListener("mousemove", e => {

        const rect = project.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * 12;

        const rotateY = ((x / rect.width) - 0.5) * -12;

        project.style.transform =
            `perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)`;

    });

    project.addEventListener("mouseleave", () => {

        project.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});


// ===============================
// Hero Image Floating Animation
// ===============================

const profile = document.querySelector(".profile-card");

if (profile) {

    let direction = 1;

    setInterval(() => {

        profile.style.transform =
            `translateY(${direction * 10}px)`;

        direction *= -1;

    }, 1800);

}


// ===============================
// Button Ripple Effect
// ===============================

const buttons = document.querySelectorAll(".btn,.btn2");

buttons.forEach(btn => {

    btn.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(
            this.clientWidth,
            this.clientHeight
        );

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        circle.style.left =
            e.offsetX - diameter / 2 + "px";

        circle.style.top =
            e.offsetY - diameter / 2 + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});
// ======================================
// DARK / LIGHT MODE
// ======================================

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const icon = themeToggle.querySelector("i");

        if (document.body.classList.contains("light-mode")) {

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        } else {

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    });

}

// ======================================
// CONTACT FORM
// ======================================

const form = document.querySelector(".contact-form form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";

                valid = false;

            } else {

                input.style.border = "2px solid #38bdf8";

            }

        });

        if (valid) {

            alert("✅ Thank you! Your message has been received.");

            form.reset();

        }

    });

}

// ======================================
// CUSTOM CURSOR GLOW
// ======================================

const cursor = document.createElement("div");

cursor.classList.add("cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

// ======================================
// BACKGROUND MUSIC
// ======================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("music-toggle");

if (music && musicBtn) {

    musicBtn.addEventListener("click", () => {

        if (music.paused) {

            music.play();

            musicBtn.innerHTML =
                '<i class="fas fa-volume-up"></i>';

        } else {

            music.pause();

            musicBtn.innerHTML =
                '<i class="fas fa-volume-mute"></i>';

        }

    });

}

// ======================================
// IMAGE HOVER EFFECT
// ======================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.05)";

        img.style.transition = ".4s";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});

// ======================================
// SECTION FADE-IN
// ======================================

window.addEventListener("scroll", () => {

    document.querySelectorAll("section").forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            section.style.opacity = "1";

            section.style.transform = "translateY(0)";

        }

    });

});

// ======================================
// NAVBAR BACKGROUND CHANGE
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 100) {

        header.style.background = "rgba(15,23,42,.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

    } else {

        header.style.background = "rgba(0,0,0,.3)";
        header.style.boxShadow = "none";

    }

});

// ======================================
// PAGE LOADED
// ======================================

console.log("%cPortfolio Loaded Successfully!",
"color:#38bdf8;font-size:20px;font-weight:bold;");

console.log("Developed by Shailaja G R");
const bars = document.querySelectorAll(".progress-bar");

const barObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.width =
            entry.target.dataset.progress + "%";

        }

    });

});

bars.forEach(bar=>{

    barObserver.observe(bar);

});

// ======================================
// END
// ======================================