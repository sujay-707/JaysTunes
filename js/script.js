
/* =========================================
   JAYSTUNES - MAIN APPLICATION
   Connects all application modules
========================================= */

const JaysTunesApp = {

    init() {
        console.log("Initializing JaysTunes...");

        this.setupSongCards();
        this.setupPlayAll();
        this.setupMoodFilters();
        this.setupKeyboardShortcuts();
        this.setupPageLinks();

        console.log("JaysTunes Application Ready!");
    },

    /* Play songs from homepage cards */
    setupSongCards() {
        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            card.addEventListener("click", event => {

                // Do not intercept navigation links
                if (event.target.closest("a")) return;

                // Avoid duplicate handling of nested play buttons
                const songId = Number(card.dataset.song);

                if (!Number.isInteger(songId)) return;

                window.dispatchEvent(
                    new CustomEvent("jaystunes:play-song", {
                        detail: {
                            songId: songId
                        }
                    })
                );
            });
        });
    },

    /* Play all songs */
    setupPlayAll() {
        const playAllBtn =
            document.getElementById("playAllBtn");

        if (!playAllBtn) return;

        playAllBtn.addEventListener("click", () => {
            window.dispatchEvent(
                new CustomEvent("jaystunes:play-song", {
                    detail: {
                        songId: 0
                    }
                })
            );
        });
    },

    /* Filter homepage cards by mood */
    setupMoodFilters() {
        const chips = document.querySelectorAll(".mood-chip");

        chips.forEach(chip => {
            chip.addEventListener("click", () => {

                chips.forEach(item => {
                    item.classList.remove("active");
                });

                chip.classList.add("active");

                const selectedGenre =
                    chip.dataset.genre || "all";

                const cards =
                    document.querySelectorAll(".song-mixes-grid .card");

                cards.forEach(card => {
                    const songId = Number(card.dataset.song);

                    const song = (window.songLibrary || [])
                        .find(item => item.id === songId);

                    if (!song) return;

                    const matches =
                        selectedGenre === "all" ||
                        song.genre === selectedGenre;

                    card.style.display = matches ? "" : "none";
                });
            });
        });
    },

    /* Keyboard shortcuts */
    setupKeyboardShortcuts() {
        document.addEventListener("keydown", event => {

            const target = event.target;

            const isTyping =
                target instanceof HTMLInputElement ||
                target instanceof HTMLTextAreaElement ||
                target.isContentEditable;

            if (isTyping) return;

            const player = window.JaysTunesPlayer;

            if (!player || !player.audio) return;

            switch (event.code) {

                case "Space":
                    event.preventDefault();
                    player.togglePlay();
                    break;

                case "ArrowRight":
                    player.audio.currentTime = Math.min(
                        player.audio.currentTime + 5,
                        player.audio.duration || player.audio.currentTime + 5
                    );
                    break;

                case "ArrowLeft":
                    player.audio.currentTime = Math.max(
                        player.audio.currentTime - 5,
                        0
                    );
                    break;

                case "ArrowUp":
                    event.preventDefault();

                    player.audio.volume = Math.min(
                        player.audio.volume + 0.1,
                        1
                    );

                    if (player.volumeBar) {
                        player.volumeBar.value =
                            player.audio.volume * 100;
                    }

                    player.isMuted = player.audio.volume === 0;
                    player.updateMuteButton();
                    break;

                case "ArrowDown":
                    event.preventDefault();

                    player.audio.volume = Math.max(
                        player.audio.volume - 0.1,
                        0
                    );

                    if (player.volumeBar) {
                        player.volumeBar.value =
                            player.audio.volume * 100;
                    }

                    player.isMuted = player.audio.volume === 0;
                    player.updateMuteButton();
                    break;

                default:
                    break;
            }
        });
    },

    /* Page navigation helpers */
    setupPageLinks() {
        const currentPage =
            window.location.pathname.split("/").pop();

        document.querySelectorAll(".sidebar-navigation .nav-link")
            .forEach(link => {

                const linkPage =
                    link.getAttribute("href")?.split("/").pop();

                if (linkPage === currentPage) {
                    link.classList.add("active");
                    link.setAttribute("aria-current", "page");
                }
            });
    }
};


/* =========================================
   START APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    JaysTunesApp.init();
});

window.JaysTunesApp = JaysTunesApp;
