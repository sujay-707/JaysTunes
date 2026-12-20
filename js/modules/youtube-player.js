
/* =========================================
   JAYSTUNES - YOUTUBE PLAYER MODULE
   Official YouTube IFrame Player API
========================================= */

const JaysTunesYouTube = {

    player: null,
    isReady: false,
    currentVideoId: null,

    init() {
        this.loadYouTubeAPI();
    },

    /* Load official YouTube API */
    loadYouTubeAPI() {
        if (window.YT && window.YT.Player) {
            this.createPlayer();
            return;
        }

        if (document.getElementById("youtube-iframe-api")) {
            return;
        }

        const script = document.createElement("script");

        script.id = "youtube-iframe-api";
        script.src = "https://www.youtube.com/iframe_api";

        document.head.appendChild(script);

        const previousCallback = window.onYouTubeIframeAPIReady;

        window.onYouTubeIframeAPIReady = () => {
            if (typeof previousCallback === "function") {
                previousCallback();
            }

            this.createPlayer();
        };
    },

    /* Create player */
    createPlayer() {
        const container = document.getElementById(
            "youtubePlayerContainer"
        );

        if (!container || !window.YT || !window.YT.Player) {
            return;
        }

        this.player = new YT.Player("youtubePlayerContainer", {
            width: "100%",
            height: "100%",

            playerVars: {
                playsinline: 1,
                controls: 1,
                rel: 0
            },

            events: {
                onReady: () => {
                    this.isReady = true;
                    console.log("YouTube player ready.");
                },

                onStateChange: event => {
                    this.handleStateChange(event);
                },

                onError: event => {
                    console.error(
                        "YouTube playback error:",
                        event.data
                    );
                }
            }
        });
    },

    /* Play video */
    playVideo(videoId) {
        if (!videoId) {
            console.error("A valid YouTube video ID is required.");
            return;
        }

        if (!this.isReady || !this.player) {
            console.warn("YouTube player is not ready yet.");
            return;
        }

        this.currentVideoId = videoId;

        this.player.loadVideoById(videoId);
    },

    /* Load playlist */
    playPlaylist(playlistId) {
        if (!playlistId) {
            console.error("A valid YouTube playlist ID is required.");
            return;
        }

        if (!this.isReady || !this.player) {
            console.warn("YouTube player is not ready yet.");
            return;
        }

        this.player.loadPlaylist({
            listType: "playlist",
            list: playlistId
        });
    },

    /* Pause */
    pause() {
        if (this.isReady && this.player) {
            this.player.pauseVideo();
        }
    },

    /* Resume */
    resume() {
        if (this.isReady && this.player) {
            this.player.playVideo();
        }
    },

    /* Stop */
    stop() {
        if (this.isReady && this.player) {
            this.player.stopVideo();
        }
    },

    /* Volume */
    setVolume(volume) {
        if (!this.isReady || !this.player) return;

        const safeVolume = Math.max(
            0,
            Math.min(100, Number(volume))
        );

        this.player.setVolume(safeVolume);
    },

    /* Handle player states */
    handleStateChange(event) {
        const states = window.YT.PlayerState;

        if (event.data === states.PLAYING) {
            console.log("YouTube video playing.");
        }

        if (event.data === states.PAUSED) {
            console.log("YouTube video paused.");
        }

        if (event.data === states.ENDED) {
            console.log("YouTube video ended.");
        }
    }
};


/* Global access */
window.JaysTunesYouTube = JaysTunesYouTube;


/* Initialize API */
document.addEventListener("DOMContentLoaded", () => {
    JaysTunesYouTube.init();
});

console.log("JaysTunes YouTube Module Loaded");
