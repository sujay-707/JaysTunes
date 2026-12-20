
/* =========================================
   JAYSTUNES - PLAYER MODULE
   Core audio playback functionality
========================================= */

const JaysTunesPlayer = {

    init() {
        this.audio = document.getElementById("audioPlayer");

        this.playBtn = document.getElementById("playBtn");
        this.previousBtn = document.getElementById("previousBtn");
        this.nextBtn = document.getElementById("nextBtn");

        this.shuffleBtn = document.getElementById("shuffleBtn");
        this.repeatBtn = document.getElementById("repeatBtn");

        this.progressBar = document.getElementById("progressBar");
        this.volumeBar = document.getElementById("volumeBar");

        this.currentTime = document.getElementById("currentTime");
        this.totalTime = document.getElementById("totalTime");

        this.songTitle = document.getElementById("currentSongTitle");
        this.songArtist = document.getElementById("currentSongArtist");
        this.songImage = document.getElementById("currentSongImage");

        this.likeBtn = document.getElementById("likeBtn");
        this.muteBtn = document.getElementById("muteBtn");

        this.songs = window.songLibrary || [];

        this.currentIndex = 0;
        this.isShuffle = false;
        this.isRepeat = false;
        this.isMuted = false;
        this.isPlaying = false;

        this.previousVolume = 0.7;

        if (!this.audio || this.songs.length === 0) {
            console.warn("JaysTunes Player: Audio or songs unavailable.");
            return;
        }

        this.audio.volume = 0.7;

        this.loadSong(0);
        this.setupEvents();
        this.setupSongEvents();

        console.log("JaysTunes Player Initialized");
    },

    /* Format audio time */
    formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remaining = Math.floor(seconds % 60);

        return `${minutes}:${String(remaining).padStart(2, "0")}`;
    },

    /* Load song */
    loadSong(index) {
        if (index < 0 || index >= this.songs.length) return;

        this.currentIndex = index;

        const song = this.songs[index];

        this.audio.src = song.audio;

        this.songTitle.textContent = song.title;
        this.songArtist.textContent = song.artist;

        this.songImage.src = song.image;
        this.songImage.alt = `${song.title} cover`;

        this.progressBar.value = 0;

        this.currentTime.textContent = "0:00";
        this.totalTime.textContent = "0:00";

        this.updateLikeButton();
        this.updatePlayButton();
    },

    /* Play */
    async play() {
        try {
            await this.audio.play();

            this.isPlaying = true;

            this.updatePlayButton();

            if (window.JaysTunesStorage) {
                window.JaysTunesStorage.addRecentlyPlayed(
                    this.currentIndex
                );
            }

        } catch (error) {
            this.isPlaying = false;

            this.updatePlayButton();

            console.error("Playback error:", error);

            alert(
                "Unable to play this track. Check the audio file path."
            );
        }
    },

    /* Pause */
    pause() {
        this.audio.pause();

        this.isPlaying = false;

        this.updatePlayButton();
    },

    /* Toggle play */
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    },

    /* Next */
    next() {
        let nextIndex;

        if (this.isShuffle && this.songs.length > 1) {
            do {
                nextIndex = Math.floor(
                    Math.random() * this.songs.length
                );
            } while (nextIndex === this.currentIndex);
        } else {
            nextIndex =
                (this.currentIndex + 1) % this.songs.length;
        }

        this.loadSong(nextIndex);
        this.play();
    },

    /* Previous */
    previous() {
        if (this.audio.currentTime > 3) {
            this.audio.currentTime = 0;
            return;
        }

        const previousIndex =
            (this.currentIndex - 1 + this.songs.length) %
            this.songs.length;

        this.loadSong(previousIndex);
        this.play();
    },

    /* Play a specific song */
    playSongById(songId) {
        const index = this.songs.findIndex(
            song => song.id === songId
        );

        if (index === -1) return;

        this.loadSong(index);
        this.play();
    },

    /* Update play button */
    updatePlayButton() {
        if (!this.playBtn) return;

        const icon = this.playBtn.querySelector("i");

        if (!icon) return;

        icon.classList.toggle("fa-play", !this.isPlaying);
        icon.classList.toggle("fa-pause", this.isPlaying);

        this.playBtn.setAttribute(
            "aria-label",
            this.isPlaying ? "Pause" : "Play"
        );
    },

    /* Like button state */
    updateLikeButton() {
        if (!this.likeBtn) return;

        const storage = window.JaysTunesStorage;

        if (!storage) return;

        const liked = storage.isSongLiked(this.currentIndex);

        const icon = this.likeBtn.querySelector("i");

        if (!icon) return;

        icon.classList.toggle("fa-solid", liked);
        icon.classList.toggle("fa-regular", !liked);

        this.likeBtn.style.color = liked ? "#ff4e45" : "";
    },

    /* Toggle like */
    toggleLike() {
        const storage = window.JaysTunesStorage;

        if (!storage) return;

        if (storage.isSongLiked(this.currentIndex)) {
            storage.removeLikedSong(this.currentIndex);
        } else {
            storage.addLikedSong(this.currentIndex);
        }

        this.updateLikeButton();

        if (window.JaysTunesLibrary) {
            window.JaysTunesLibrary.refresh();
        }
    },

    /* Shuffle */
    toggleShuffle() {
        this.isShuffle = !this.isShuffle;

        this.shuffleBtn.classList.toggle(
            "active",
            this.isShuffle
        );

        this.shuffleBtn.style.color =
            this.isShuffle ? "#ff4e45" : "";
    },

    /* Repeat */
    toggleRepeat() {
        this.isRepeat = !this.isRepeat;

        this.audio.loop = this.isRepeat;

        this.repeatBtn.classList.toggle(
            "active",
            this.isRepeat
        );

        this.repeatBtn.style.color =
            this.isRepeat ? "#ff4e45" : "";
    },

    /* Mute */
    toggleMute() {
        if (this.audio.volume > 0) {
            this.previousVolume = this.audio.volume;
            this.audio.volume = 0;
            this.isMuted = true;
        } else {
            this.audio.volume = this.previousVolume || 0.7;
            this.isMuted = false;
        }

        if (this.volumeBar) {
            this.volumeBar.value = this.audio.volume * 100;
        }

        this.updateMuteButton();
    },

    /* Mute icon */
    updateMuteButton() {
        if (!this.muteBtn) return;

        const icon = this.muteBtn.querySelector("i");

        if (!icon) return;

        icon.classList.toggle(
            "fa-volume-high",
            !this.isMuted
        );

        icon.classList.toggle(
            "fa-volume-xmark",
            this.isMuted
        );
    },

    /* Progress update */
    updateProgress() {
        if (
            !Number.isFinite(this.audio.duration) ||
            this.audio.duration <= 0
        ) {
            return;
        }

        this.progressBar.value =
            (this.audio.currentTime / this.audio.duration) * 100;

        this.currentTime.textContent =
            this.formatTime(this.audio.currentTime);
    },

    /* Seek */
    seek() {
        if (Number.isFinite(this.audio.duration)) {
            this.audio.currentTime =
                (Number(this.progressBar.value) / 100) *
                this.audio.duration;
        }
    },

    /* Set volume */
    setVolume() {
        this.audio.volume =
            Number(this.volumeBar.value) / 100;

        this.isMuted = this.audio.volume === 0;

        this.updateMuteButton();
    },

    /* Event listeners */
    setupEvents() {
        this.playBtn?.addEventListener(
            "click",
            () => this.togglePlay()
        );

        this.nextBtn?.addEventListener(
            "click",
            () => this.next()
        );

        this.previousBtn?.addEventListener(
            "click",
            () => this.previous()
        );

        this.shuffleBtn?.addEventListener(
            "click",
            () => this.toggleShuffle()
        );

        this.repeatBtn?.addEventListener(
            "click",
            () => this.toggleRepeat()
        );

        this.likeBtn?.addEventListener(
            "click",
            () => this.toggleLike()
        );

        this.muteBtn?.addEventListener(
            "click",
            () => this.toggleMute()
        );

        this.progressBar?.addEventListener(
            "input",
            () => this.seek()
        );

        this.volumeBar?.addEventListener(
            "input",
            () => this.setVolume()
        );

        this.audio.addEventListener("loadedmetadata", () => {
            this.totalTime.textContent =
                this.formatTime(this.audio.duration);
        });

        this.audio.addEventListener(
            "timeupdate",
            () => this.updateProgress()
        );

        this.audio.addEventListener("ended", () => {
            if (!this.isRepeat) {
                this.next();
            }
        });

        this.audio.addEventListener("play", () => {
            this.isPlaying = true;
            this.updatePlayButton();
        });

        this.audio.addEventListener("pause", () => {
            this.isPlaying = false;
            this.updatePlayButton();
        });

        this.audio.addEventListener("error", () => {
            console.error(
                "Audio could not load:",
                this.songs[this.currentIndex]?.audio
            );
        });
    },

    /* Listen for song requests from other modules */
    setupSongEvents() {
        window.addEventListener(
            "jaystunes:play-song",
            event => {
                this.playSongById(event.detail.songId);
            }
        );
    }
};


/* Global access */
window.JaysTunesPlayer = JaysTunesPlayer;


/* Initialize after HTML loads */
document.addEventListener("DOMContentLoaded", () => {
    JaysTunesPlayer.init();
});

console.log("JaysTunes Player Module Loaded");
