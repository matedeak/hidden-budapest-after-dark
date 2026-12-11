
// ==================================
// COMPARE.JS
// The filter buttons on compare.html.
// Works like the station filters on the
// Course Map page of our kiosk project.
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // ELEMENTS
    // ==================================

    const filterButtons = document.querySelectorAll(".filter-chip");
    const placeCards = document.querySelectorAll(".compare-card");
    const resultText = document.getElementById("result-text");
    const clearButton = document.getElementById("clear-button");

    if (filterButtons.length === 0) {
        return;
    }


    // ==================================
    // TEXTS
    // ==================================

    // Names of the filters, for the result text
    const filterNames = {
        techno: "Techno",
        live: "Live music",
        cheap: "Under €10",
        card: "Pay by card"
    };

    // Label on a card that does not match
    const missingTexts = {
        techno: "No techno",
        live: "No live music",
        cheap: "Price varies",
        card: "Card not confirmed"
    };


    // ==================================
    // UPDATE THE CARDS
    // ==================================

    function updateCards() {

        // 1. Which filters are switched on?

        const activeFilters = [];

        filterButtons.forEach(button => {

            if (button.classList.contains("is-active")) {
                activeFilters.push(button.dataset.filter);
            }

        });


        // 2. Check every place

        let matches = 0;

        placeCards.forEach(card => {

            // For example data-tags="techno live cheap"
            const placeTags = card.dataset.tags.split(" ");
            const badge = card.querySelector(".compare-badge");

            // Find the first active filter that this place does not have
            let missingFilter = null;

            activeFilters.forEach(filter => {

                if (!placeTags.includes(filter) && missingFilter === null) {
                    missingFilter = filter;
                }

            });

            if (activeFilters.length === 0) {

                // No filter is on: show every place normally
                card.classList.remove("is-match", "is-dimmed");
                badge.hidden = true;
                matches++;

            } else if (missingFilter === null) {

                // The place has every filter: it lights up
                card.classList.add("is-match");
                card.classList.remove("is-dimmed");
                badge.textContent = "Matches";
                badge.hidden = false;
                matches++;

            } else {

                // The place is missing something: it fades out
                card.classList.add("is-dimmed");
                card.classList.remove("is-match");
                badge.textContent = missingTexts[missingFilter];
                badge.hidden = false;

            }

        });


        // 3. Update the result text and the Clear button

        if (activeFilters.length === 0) {

            resultText.textContent = "Showing all 3 places";

        } else {

            const chosenNames = activeFilters.map(filter => filterNames[filter]).join(" + ");

            if (matches === 0) {
                resultText.textContent = `No place matches ${chosenNames}. Switch a filter off.`;
            } else {
                resultText.textContent = `Showing ${matches} of 3 places for ${chosenNames}`;
            }

        }

        clearButton.hidden = activeFilters.length === 0;

    }


    // ==================================
    // CLICK EVENTS
    // ==================================

    // Click on a filter: switch it on or off
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const isActive = button.classList.toggle("is-active");

            button.setAttribute("aria-pressed", String(isActive));

            updateCards();

        });

    });

    // Click on "Clear": switch every filter off
    clearButton.addEventListener("click", () => {

        filterButtons.forEach(button => {

            button.classList.remove("is-active");
            button.setAttribute("aria-pressed", "false");

        });

        updateCards();

    });


    // ==================================
    // INITIAL STATE
    // ==================================

    // No filter selected on page load.
    updateCards();

});
