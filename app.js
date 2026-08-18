// Application JavaScript - The Kaizen School

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOMContentLoaded: Initializing scripts...");

    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 1. Theme Switcher (Dark / Light Mode)
    const themeToggle = document.getElementById("themeToggle");
    const htmlEl = document.documentElement;
    const darkIcon = document.querySelector(".theme-icon-dark");
    const lightIcon = document.querySelector(".theme-icon-light");

    if (themeToggle) {
        const savedTheme = localStorage.getItem("theme");
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const defaultTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
        setTheme(defaultTheme);

        themeToggle.addEventListener("click", () => {
            const currentTheme = htmlEl.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            setTheme(newTheme);
        });
    }

    function setTheme(theme) {
        htmlEl.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        if (darkIcon && lightIcon) {
            if (theme === "dark") {
                darkIcon.style.display = "none";
                lightIcon.style.display = "block";
            } else {
                darkIcon.style.display = "block";
                lightIcon.style.display = "none";
            }
        }
    }

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navMenu = document.getElementById("navMenu");

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            const menuIcon = mobileMenuBtn.querySelector("i");
            if (menuIcon) {
                if (navMenu.classList.contains("open")) {
                    menuIcon.setAttribute("data-lucide", "x");
                } else {
                    menuIcon.setAttribute("data-lucide", "menu");
                }
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        });
    }

    // Close menu when clicking a nav link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu) navMenu.classList.remove("open");
            if (mobileMenuBtn) {
                const menuIcon = mobileMenuBtn.querySelector("i");
                if (menuIcon) {
                    menuIcon.setAttribute("data-lucide", "menu");
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }
            }
        });
    });

    // 3. Scroll Spy Navigation Highlight
    const sections = document.querySelectorAll("section");
    window.addEventListener("scroll", () => {
        let current = "";
        const scrollPos = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= (sectionTop - 150)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").slice(1) === current) {
                link.classList.add("active");
            }
        });
    });

    // 4. Events Timeline Category Filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const eventCards = document.querySelectorAll(".event-card-wrapper");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            eventCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "block";
                    card.style.animation = "fadeIn 0.4s forwards";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 5. Multi-Step Admissions Form Stepper Controller
    const admissionsForm = document.getElementById("admissionsForm");
    const steps = document.querySelectorAll(".form-step-content");
    const dots = document.querySelectorAll(".step-dot");
    const progressLine = document.getElementById("stepperLine");
    const successOverlay = document.getElementById("formSuccessOverlay");
    const successEmailEl = document.getElementById("successEmailPlaceholder");
    const resetFormBtn = document.getElementById("btnResetForm");

    let currentStep = 1;
    const totalSteps = steps.length;

    // Next step action
    const btnNext1 = document.getElementById("btnNext1");
    const btnNext2 = document.getElementById("btnNext2");

    if (btnNext1) {
        btnNext1.addEventListener("click", () => {
            console.log("Next Step 1 clicked");
            if (validateStep(1)) {
                changeStep(2);
            }
        });
    }

    if (btnNext2) {
        btnNext2.addEventListener("click", () => {
            console.log("Next Step 2 clicked");
            if (validateStep(2)) {
                changeStep(3);
            }
        });
    }

    // Prev step action
    const btnPrev2 = document.getElementById("btnPrev2");
    const btnPrev3 = document.getElementById("btnPrev3");

    if (btnPrev2) {
        btnPrev2.addEventListener("click", () => {
            console.log("Prev Step 2 clicked");
            changeStep(1);
        });
    }

    if (btnPrev3) {
        btnPrev3.addEventListener("click", () => {
            console.log("Prev Step 3 clicked");
            changeStep(2);
        });
    }

    // Update visual step
    function changeStep(newStep) {
        console.log(`Changing step to: ${newStep}`);
        if (newStep < 1 || newStep > totalSteps) return;

        steps.forEach(step => {
            if (parseInt(step.getAttribute("data-step")) === newStep) {
                step.classList.add("active");
            } else {
                step.classList.remove("active");
            }
        });

        dots.forEach(dot => {
            const stepNum = parseInt(dot.getAttribute("data-step"));
            if (stepNum === newStep) {
                dot.classList.add("active");
                dot.classList.remove("completed");
            } else if (stepNum < newStep) {
                dot.classList.add("completed");
                dot.classList.remove("active");
            } else {
                dot.classList.remove("active", "completed");
            }
        });

        if (progressLine) {
            const percentage = ((newStep - 1) / (totalSteps - 1)) * 100;
            progressLine.style.background = `linear-gradient(to right, var(--primary) 0%, var(--primary) ${percentage}%, var(--border-color) ${percentage}%, var(--border-color) 100%)`;
        }

        currentStep = newStep;
    }

    // Validate specific step
    function validateStep(stepNum) {
        const stepContainer = document.querySelector(`.form-step-content[data-step="${stepNum}"]`);
        if (!stepContainer) return false;

        const inputs = stepContainer.querySelectorAll("input[required], select[required]");
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add("invalid");
                isValid = false;
            } else {
                input.classList.remove("invalid");
            }

            // Email validation
            if (input.type === "email" && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    input.classList.add("invalid");
                    isValid = false;
                }
            }
            // Phone validation
            if (input.type === "tel" && input.value) {
                const phoneRegex = /^\+?[0-9\s-]{7,15}$/;
                if (!phoneRegex.test(input.value)) {
                    input.classList.add("invalid");
                    isValid = false;
                }
            }
        });

        console.log(`Validation result for step ${stepNum}: ${isValid}`);
        return isValid;
    }

    // Form submission
    if (admissionsForm) {
        admissionsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            console.log("Form submit triggered, validating final step...");
            if (validateStep(currentStep)) {
                const emailVal = document.getElementById("parentEmail").value;
                if (successEmailEl) {
                    successEmailEl.textContent = emailVal;
                }
                if (successOverlay) {
                    successOverlay.classList.add("show");
                }
            }
        });
    }

    // Reset inquiry form
    if (resetFormBtn) {
        resetFormBtn.addEventListener("click", () => {
            admissionsForm.reset();
            if (successOverlay) {
                successOverlay.classList.remove("show");
            }
            changeStep(1);
        });
    }

    // 6. Interactive Parent Portal Simulation
    const btnLoginMock = document.getElementById("btnLoginMock");
    const btnLogoutMock = document.getElementById("btnLogoutMock");
    const portalLoggedOut = document.getElementById("portalLoggedOut");
    const portalLoggedIn = document.getElementById("portalLoggedIn");

    if (btnLoginMock && portalLoggedOut && portalLoggedIn) {
        btnLoginMock.addEventListener("click", (e) => {
            e.preventDefault();
            console.log("Parent portal mock login clicked");
            portalLoggedOut.style.display = "none";
            portalLoggedIn.style.display = "block";
            portalLoggedIn.style.animation = "fadeIn 0.5s forwards";
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    }

    if (btnLogoutMock && portalLoggedOut && portalLoggedIn) {
        btnLogoutMock.addEventListener("click", (e) => {
            e.preventDefault();
            console.log("Parent portal mock logout clicked");
            portalLoggedIn.style.display = "none";
            portalLoggedOut.style.display = "block";
            portalLoggedOut.style.animation = "fadeIn 0.5s forwards";
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    }

    // Initialize line view
    changeStep(1);
});
