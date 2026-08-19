// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


// Close mobile menu after clicking a navigation link

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// ==========================================
// TYPING ANIMATION
// ==========================================

const typingText = document.getElementById("typingText");

const words = [
    "Aspiring Software Developer",
    "Problem Solver",
    "B.Tech IT Student",
    "Technology Enthusiast"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }

        }

    }

    const speed = deleting ? 45 : 90;

    setTimeout(typeEffect, speed);
}

typeEffect();


// ==========================================
// DARK / LIGHT MODE
// ==========================================

const themeToggle = document.getElementById("themeToggle");

function updateThemeIcon() {

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("light-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }
}


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const theme =
        document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

    localStorage.setItem("portfolio-theme", theme);

    updateThemeIcon();

});


if (localStorage.getItem("portfolio-theme") === "light") {

    document.body.classList.add("light-mode");

}

updateThemeIcon();


// ==========================================
// SKILL BAR ANIMATION
// ==========================================

const skillBars =
    document.querySelectorAll(".skill-bar div");

let skillsAnimated = false;

function animateSkills() {

    const skillsSection =
        document.getElementById("skills");

    const sectionTop =
        skillsSection.getBoundingClientRect().top;

    if (
        sectionTop <
        window.innerHeight - 100 &&
        !skillsAnimated
    ) {

        skillBars.forEach(bar => {

            bar.style.width =
                bar.getAttribute("data-width");

        });

        skillsAnimated = true;
    }

}

window.addEventListener("scroll", animateSkills);

animateSkills();


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".navbar a");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);


// ==========================================
// SCROLL TO TOP
// ==========================================

const scrollTop =
    document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTop.classList.add("show");

    } else {

        scrollTop.classList.remove("show");

    }

});


scrollTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();


    // Empty field validation

    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        formMessage.style.color = "#ef4444";

        formMessage.textContent =
            "Please fill in all the fields.";

        return;

    }


    // Email validation

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        formMessage.style.color = "#ef4444";

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Success message

    formMessage.style.color = "#22c55e";

    formMessage.textContent =
        "Thank you! Your message has been submitted successfully.";

    contactForm.reset();

});


// ==========================================
// REVEAL ANIMATION
// ==========================================

const animatedElements =
    document.querySelectorAll(
        ".project-card, .skill-category, .activity-card, .timeline-item"
    );


animatedElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

});


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


animatedElements.forEach(element => {

    revealObserver.observe(element);

});


// ==========================================
// HEADER BACKGROUND ON SCROLL
// ==========================================

const header =
    document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 40px rgba(0, 0, 0, 0.15)";

    } else {

        header.style.boxShadow = "none";

    }

});
