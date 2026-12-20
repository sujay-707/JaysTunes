
/* =========================================
   JAYSTUNES - SEARCH MODULE
========================================= */

const JaysTunesSearch = {

    init() {
        this.searchInput = document.getElementById("searchInput");
        this.searchClearBtn = document.getElementById("searchClearBtn");

        this.cards = document.querySelectorAll(".card");

        this.setupSearch();
        this.setupClearButton();
    },

    /* Search songs */
    setupSearch() {
        if (!this.searchInput) return;

        this.searchInput.addEventListener("input", () => {
            this.filterSongs(this.searchInput.value);
        });

        /* Enter key */
        this.searchInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                this.filterSongs(this.searchInput.value);
            }
        });
    },

    /* Filter cards */
    filterSongs(searchTerm) {
        const query = searchTerm.trim().toLowerCase();

        this.cards.forEach(card => {
            const title = card.textContent.toLowerCase();

            const matches = title.includes(query);

            card.style.display = matches ? "" : "none";
        });

        if (this.searchClearBtn) {
            this.searchClearBtn.style.display =
                query ? "block" : "none";
        }

        this.showNoResults(query);
    },

    /* No results message */
    showNoResults(query) {
        const grid = document.querySelector(".song-mixes-grid");

        if (!grid) return;

        let message = grid.querySelector(".search-empty-message");

        const visibleCards = Array.from(this.cards).filter(card => {
            return card.closest(".song-mixes-grid") &&
                card.style.display !== "none";
        });

        if (query && visibleCards.length === 0) {
            if (!message) {
                message = document.createElement("p");

                message.className = "search-empty-message";
                message.textContent = "No matching songs found.";

                grid.appendChild(message);
            }
        } else if (message) {
            message.remove();
        }
    },

    /* Clear search */
    setupClearButton() {
        if (!this.searchClearBtn || !this.searchInput) return;

        this.searchClearBtn.style.display = "none";

        this.searchClearBtn.addEventListener("click", () => {
            this.searchInput.value = "";

            this.filterSongs("");

            this.searchInput.focus();
        });
    },

    /* Reset search */
    reset() {
        if (!this.searchInput) return;

        this.searchInput.value = "";
        this.filterSongs("");
    }
};


/* Initialize search */
document.addEventListener("DOMContentLoaded", () => {
    JaysTunesSearch.init();
});


/* Global access */
window.JaysTunesSearch = JaysTunesSearch;

console.log("JaysTunes Search Module Loaded");
