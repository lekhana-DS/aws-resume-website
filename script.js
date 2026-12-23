
document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {

        let menuToggle = document.querySelector(".menu-toggle");

        // Create the menu button if it does not exist
        if (!menuToggle) {
            menuToggle = document.createElement("button");
            menuToggle.className = "menu-toggle";
            menuToggle.type = "button";
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Toggle navigation");
            menuToggle.setAttribute("aria-expanded", "false");

            navbar.insertBefore(menuToggle, navLinks);
        }

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Close menu after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    /* =========================================
       2. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .skill-category, " +
        ".project-card, .experience-card, .education-card, .contact-details"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal", "show");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }


    /* =========================================
       3. PORTFOLIO GUIDE INTRODUCTIONS
    ========================================= */

    const introductions = {

        home: {
            message:
                "Hello! Welcome to my little corner of the internet. I'm glad you're here. Let's explore my journey! 👋"
        },

        about: {
            message:
                "A little about me: I'm a Computer Science graduate interested in software development, problem-solving and emerging technologies."
        },

        skills: {
            message:
                "Here are the technologies I've been learning and working with, from Java and databases to web development and cloud services."
        },

        projects: {
            message:
                "This is where ideas become practical applications! Have a look at my Java projects and AWS portfolio website."
        },

        experience: {
            message:
                "Here's a glimpse of my professional journey and my experience exploring machine learning and software development."
        },

        education: {
            message:
                "Every milestone has contributed to my learning journey. Here's a look at my academic background."
        },

        publications: {
            message:
                "Beyond academics and projects, I've explored research, presented ideas and continued learning through certifications."
        },

        contact: {
            message:
                "Thank you for exploring my portfolio! If you'd like to discuss an opportunity or collaborate, let's connect. 💚"
        }

    };


    /* =========================================
       4. PORTFOLIO GUIDE ELEMENTS
    ========================================= */

    const avatarGuide = document.getElementById("avatar-guide");
    const avatarBubble = document.getElementById("avatar-bubble");
    const avatarImage = document.getElementById("avatar-img");

    const sectionIds = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "education",
        "publications",
        "contact"
    ];

    const sections = sectionIds
        .map(id => document.getElementById(id))
        .filter(section => section !== null);

    let currentSection = "";
    let dialogueTimer = null;


    /* =========================================
       5. UPDATE PORTFOLIO GUIDE DIALOGUE
    ========================================= */

    function updateDialogue(sectionId) {

        if (sectionId === currentSection) return;

        const introduction = introductions[sectionId];

        if (!introduction || !avatarBubble) return;

        currentSection = sectionId;

        // Cancel any pending dialogue update
        clearTimeout(dialogueTimer);

        // Start transition
        avatarBubble.classList.add("updating");

        dialogueTimer = setTimeout(function () {

            const label = document.createElement("span");
            label.className = "bubble-label";
            label.textContent = "YOUR PORTFOLIO GUIDE";

            const paragraph = document.createElement("p");
            paragraph.textContent = introduction.message;

            // Replace previous dialogue safely
            avatarBubble.replaceChildren(label, paragraph);

            avatarBubble.classList.remove("updating");

        }, 250);
    }


    /* =========================================
       6. DETECT THE SECTION BEING VIEWED
    ========================================= */

    function detectActiveSection() {

        if (!sections.length) return;

        // Reference point inside the viewport
        const referencePoint = window.innerHeight * 0.40;

        let activeSection = null;
        let minimumDistance = Infinity;

        sections.forEach(section => {

            const rect = section.getBoundingClientRect();

            let distance = 0;

            // Reference point is inside this section
            if (
                rect.top <= referencePoint &&
                rect.bottom > referencePoint
            ) {
                distance = 0;
            }

            // Section is above the reference point
            else if (rect.bottom <= referencePoint) {
                distance = referencePoint - rect.bottom;
            }

            // Section is below the reference point
            else {
                distance = rect.top - referencePoint;
            }

            if (distance < minimumDistance) {
                minimumDistance = distance;
                activeSection = section;
            }

        });

        if (activeSection) {
            updateDialogue(activeSection.id);
            updateActiveNavigation(activeSection.id);
        }
    }


    /* =========================================
       7. ACTIVE NAVIGATION HIGHLIGHT
    ========================================= */

    function updateActiveNavigation(sectionId) {

        document.querySelectorAll(".nav-links a").forEach(link => {

            const target = link.getAttribute("href");

            link.classList.toggle(
                "active",
                target === "#" + sectionId
            );

        });
    }


    /* =========================================
       8. OPTIMIZED SCROLL HANDLING
    ========================================= */

    let scrollScheduled = false;

    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(function () {

            detectActiveSection();

            scrollScheduled = false;

        });
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    window.addEventListener("resize", handleScroll);


    /* =========================================
       9. AVATAR CLICK - RETURN TO HOME
    ========================================= */

    if (avatarGuide && avatarImage) {

        avatarImage.style.cursor = "pointer";
        avatarImage.style.pointerEvents = "auto";

        avatarImage.setAttribute(
            "title",
            "Click to return to the top"
        );

        avatarImage.addEventListener("click", function () {

            const homeSection = document.getElementById("home");

            if (homeSection) {

                homeSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });
    }


    /* =========================================
       10. INITIALIZE PORTFOLIO GUIDE
    ========================================= */

    detectActiveSection();


});
