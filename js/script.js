
// ==================================
// SCRIPT.JS
// Used on every page: opens and closes
// the mobile menu.
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // ELEMENTS
    // ==================================

    const header = document.querySelector(".site-header");
    const menuButton = document.querySelector(".menu-button");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!header || !menuButton) {
        return;
    }


    // ==================================
    // OPEN AND CLOSE THE MENU
    // ==================================

    function openMenu() {

        // The CSS shows the menu when the header has the class "is-open"
        header.classList.add("is-open");
        document.body.classList.add("menu-open");

        // Tells screen readers that the menu is open
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close menu");

    }

    function closeMenu() {

        header.classList.remove("is-open");
        document.body.classList.remove("menu-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");

    }


    // ==================================
    // CLICK ON THE MENU BUTTON
    // ==================================

    menuButton.addEventListener("click", () => {

        if (header.classList.contains("is-open")) {
            closeMenu();
        } else {
            openMenu();
        }

    });


    // ==================================
    // CLOSE THE MENU
    // ==================================

    // When a link in the menu is clicked
    navLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // When the Escape key is pressed
    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && header.classList.contains("is-open")) {
            closeMenu();
            menuButton.focus();
        }

    });

});
