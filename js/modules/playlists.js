
/* =========================================
   JAYSTUNES - PLAYLIST MODULE
========================================= */

const JaysTunesPlaylists = {

    init() {
        this.storage = window.JaysTunesStorage;

        this.createPlaylistBtn =
            document.getElementById("createPlaylistBtn");

        this.createPlaylistBoxBtn =
            document.getElementById("createPlaylistBoxBtn");

        this.userPlaylists =
            document.getElementById("userPlaylists");

        this.setupCreateButtons();
        this.renderPlaylists();
    },

    /* Create playlist */
    createPlaylist() {
        if (!this.storage) {
            alert("Storage module is not available.");
            return;
        }

        const name = prompt("Enter your playlist name:");

        if (!name || !name.trim()) return;

        const playlists = this.storage.getPlaylists();

        const exists = playlists.some(
            playlist =>
                playlist.name.toLowerCase() === name.trim().toLowerCase()
        );

        if (exists) {
            alert("A playlist with this name already exists.");
            return;
        }

        this.storage.createPlaylist(name);

        this.renderPlaylists();

        alert(`Playlist "${name.trim()}" created successfully!`);
    },

    /* Create button events */
    setupCreateButtons() {
        if (this.createPlaylistBtn) {
            this.createPlaylistBtn.addEventListener(
                "click",
                () => this.createPlaylist()
            );
        }

        if (this.createPlaylistBoxBtn) {
            this.createPlaylistBoxBtn.addEventListener(
                "click",
                () => this.createPlaylist()
            );
        }
    },

    /* Render playlists */
    renderPlaylists() {
        if (!this.userPlaylists || !this.storage) return;

        const playlists = this.storage.getPlaylists();

        this.userPlaylists.innerHTML = "";

        if (playlists.length === 0) {
            this.userPlaylists.innerHTML = `
                <p class="empty-message">
                    No playlists created yet.
                </p>
            `;
            return;
        }

        playlists.forEach(playlist => {
            const item = document.createElement("div");

            item.className = "sidebar-playlist";

            item.innerHTML = `
                <span class="playlist-mini-icon">
                    <i class="fa-solid fa-music"></i>
                </span>

                <span class="playlist-name">
                    ${playlist.name}
                </span>

                <button
                    class="delete-playlist-btn"
                    aria-label="Delete ${playlist.name}"
                    title="Delete playlist"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;

            item.addEventListener("click", event => {
                if (event.target.closest(".delete-playlist-btn")) {
                    return;
                }

                this.openPlaylist(playlist.id);
            });

            item.querySelector(".delete-playlist-btn")
                .addEventListener("click", event => {
                    event.stopPropagation();

                    this.deletePlaylist(playlist.id);
                });

            this.userPlaylists.appendChild(item);
        });
    },

    /* Delete playlist */
    deletePlaylist(playlistId) {
        const confirmDelete = confirm(
            "Are you sure you want to delete this playlist?"
        );

        if (!confirmDelete) return;

        this.storage.deletePlaylist(playlistId);

        this.renderPlaylists();
    },

    /* Add song to playlist */
    addSong(playlistId, songId) {
        const success = this.storage.addSongToPlaylist(
            playlistId,
            songId
        );

        if (success) {
            alert("Song added to playlist.");
        }
    },

    /* Open playlist */
    openPlaylist(playlistId) {
        const playlist = this.storage
            .getPlaylists()
            .find(item => item.id === playlistId);

        if (!playlist) return;

        sessionStorage.setItem(
            "jaystunes-current-playlist",
            String(playlistId)
        );

        window.location.href = "./pages/playlist.html";
    },

    /* Get selected playlist */
    getCurrentPlaylist() {
        const playlistId = Number(
            sessionStorage.getItem("jaystunes-current-playlist")
        );

        return this.storage
            .getPlaylists()
            .find(item => item.id === playlistId) || null;
    }
};


/* Initialize playlists */
document.addEventListener("DOMContentLoaded", () => {
    JaysTunesPlaylists.init();
});


/* Global access */
window.JaysTunesPlaylists = JaysTunesPlaylists;

console.log("JaysTunes Playlist Module Loaded");
