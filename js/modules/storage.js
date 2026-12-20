
/* =========================================
   JAYSTUNES - STORAGE MODULE
   Handles browser localStorage
========================================= */

const JaysTunesStorage = {

    /* Storage keys */
    keys: {
        likedSongs: "jaystunes-liked-songs",
        recentlyPlayed: "jaystunes-recently-played",
        playlists: "jaystunes-playlists",
        volume: "jaystunes-volume"
    },

    /* Read data safely */
    get(key, fallback = []) {
        try {
            const savedData = localStorage.getItem(key);

            if (savedData === null) {
                return fallback;
            }

            return JSON.parse(savedData);

        } catch (error) {
            console.error("Storage read error:", error);
            return fallback;
        }
    },

    /* Save data */
    set(key, value) {
        try {
            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch (error) {
            console.error("Storage save error:", error);
            return false;
        }
    },

    /* Remove data */
    remove(key) {
        localStorage.removeItem(key);
    },

    /* Liked songs */
    getLikedSongs() {
        return this.get(this.keys.likedSongs, []);
    },

    saveLikedSongs(songs) {
        return this.set(this.keys.likedSongs, songs);
    },

    addLikedSong(songId) {
        const liked = this.getLikedSongs();

        if (!liked.includes(songId)) {
            liked.push(songId);
        }

        this.saveLikedSongs(liked);
        return liked;
    },

    removeLikedSong(songId) {
        const liked = this.getLikedSongs()
            .filter(id => id !== songId);

        this.saveLikedSongs(liked);
        return liked;
    },

    isSongLiked(songId) {
        return this.getLikedSongs().includes(songId);
    },

    /* Recently played */
    getRecentlyPlayed() {
        return this.get(this.keys.recentlyPlayed, []);
    },

    addRecentlyPlayed(songId) {
        const recent = [
            songId,
            ...this.getRecentlyPlayed().filter(id => id !== songId)
        ].slice(0, 20);

        this.set(this.keys.recentlyPlayed, recent);

        return recent;
    },

    /* Playlists */
    getPlaylists() {
        return this.get(this.keys.playlists, []);
    },

    savePlaylists(playlists) {
        return this.set(this.keys.playlists, playlists);
    },

    createPlaylist(name) {
        const playlists = this.getPlaylists();

        const playlist = {
            id: Date.now(),
            name: name.trim(),
            songs: [],
            createdAt: new Date().toISOString()
        };

        playlists.push(playlist);

        this.savePlaylists(playlists);

        return playlist;
    },

    deletePlaylist(playlistId) {
        const playlists = this.getPlaylists()
            .filter(playlist => playlist.id !== playlistId);

        this.savePlaylists(playlists);

        return playlists;
    },

    addSongToPlaylist(playlistId, songId) {
        const playlists = this.getPlaylists();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) return false;

        if (!playlist.songs.includes(songId)) {
            playlist.songs.push(songId);
        }

        this.savePlaylists(playlists);

        return true;
    },

    removeSongFromPlaylist(playlistId, songId) {
        const playlists = this.getPlaylists();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) return false;

        playlist.songs = playlist.songs.filter(
            id => id !== songId
        );

        this.savePlaylists(playlists);

        return true;
    },

    /* Volume preference */
    getVolume() {
        return this.get(this.keys.volume, 70);
    },

    saveVolume(volume) {
        return this.set(this.keys.volume, volume);
    }
};


/* Make module accessible globally */
window.JaysTunesStorage = JaysTunesStorage;

console.log("JaysTunes Storage Module Loaded");
