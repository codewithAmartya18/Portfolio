
/* =================================
   AMARTYA.DEV - JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // PAGE LOADER

    const loader = document.querySelector(".page-loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 700);
    });

    // Fallback in case the load event has already fired
    if (document.readyState === "complete") {
        loader.classList.add("hide");
    }


    // TYPING ANIMATION

    const typingText = document.getElementById("typingText");

    const roles = [
        "Aspiring Software Developer",
        "Java Programmer",
        "Frontend Developer",
        "Problem Solver"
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
                setTimeout(typeEffect, 1400);
                return;
            }

        } else {

            typingText.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, deleting ? 45 : 85);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typeEffect();
    } else {
        typingText.textContent = roles[0];
    }


    // NAVBAR SCROLL EFFECT

    const navbar = document.querySelector(".navbar");

    function handleNavbar() {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", handleNavbar, {
        passive: true
    });

    handleNavbar();


    // MOBILE MENU

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(".reveal");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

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

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ACTIVE NAVIGATION ON SCROLL

    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navItems.forEach(link => {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === "#" + currentId
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // MOUSE FOLLOWING GLOW

    const cursorGlow = document.querySelector(".cursor-glow");

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        window.addEventListener("pointermove", event => {

            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";

        }, {
            passive: true
        });

    }


    // AUTOMATIC COPYRIGHT YEAR

    document.getElementById("year").textContent =
        new Date().getFullYear();


    console.log("AMARTYA.DEV portfolio initialized successfully.");

});
