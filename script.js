document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       DARK MODE
    ========================= */

    const themeToggle =
        document.getElementById("theme-toggle");

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        if (themeToggle) {
            themeToggle.textContent = "☀️";
        }

    }


    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {

                themeToggle.textContent = "☀️";

                localStorage.setItem("theme", "dark");

            } else {

                themeToggle.textContent = "🌙";

                localStorage.setItem("theme", "light");

            }

        });

    }


    /* =========================
       MOBILE MENU
    ========================= */

    const menuToggle =
        document.getElementById("menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");


    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            if (navLinks.classList.contains("active")) {

                menuToggle.textContent = "✕";

            } else {

                menuToggle.textContent = "☰";

            }

        });


        /* Close menu after clicking a link */

        const navItems =
            navLinks.querySelectorAll("a");


        navItems.forEach(function (item) {

            item.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

            });

        });

    }


    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm =
        document.getElementById("contact-form");

    const formMessage =
        document.getElementById("form-message");


    if (contactForm && formMessage) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                formMessage.textContent =
                    "✅ Message sent successfully! Thank you for contacting me.";

                formMessage.classList.add("show");

                contactForm.reset();

            }
        );

    }

});