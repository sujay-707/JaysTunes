
/* =========================================
   JAYSTUNES AI ASSISTANT
   Demo Version - Predefined Responses
========================================= */

const JaysTunesAssistant = {

    // =====================================
    // 1. INITIALIZE
    // =====================================

    init() {

        this.toggle = document.getElementById("aiChatToggle");
        this.panel = document.getElementById("aiChatPanel");
        this.close = document.getElementById("aiChatClose");

        this.form = document.getElementById("aiChatForm");
        this.input = document.getElementById("aiChatInput");

        this.messages = document.getElementById("aiChatMessages");

        if (
            !this.toggle ||
            !this.panel ||
            !this.close ||
            !this.form ||
            !this.input ||
            !this.messages
        ) {
            console.error("JaysTunes Assistant: Required elements not found.");
            return;
        }

        this.setupEvents();

        console.log("JaysTunes Assistant initialized!");

    },


    // =====================================
    // 2. EVENT LISTENERS
    // =====================================

    setupEvents() {

        // Open chat
        this.toggle.addEventListener("click", () => {
            this.openChat();
        });


        // Close chat
        this.close.addEventListener("click", () => {
            this.closeChat();
        });


        // Send message
        this.form.addEventListener("submit", (event) => {

            event.preventDefault();

            this.sendMessage();

        });


        // Suggested questions
        document.querySelectorAll(".ai-suggestion").forEach(button => {

            button.addEventListener("click", () => {

                const question =
                    button.dataset.question || button.textContent.trim();

                this.input.value = question;

                this.sendMessage();

            });

        });


        // Escape key closes chat
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape" && !this.panel.hidden) {

                this.closeChat();

            }

        });

    },


    // =====================================
    // 3. OPEN CHAT
    // =====================================

    openChat() {

        this.panel.hidden = false;

        this.toggle.setAttribute("aria-expanded", "true");

        this.input.focus();

    },


    // =====================================
    // 4. CLOSE CHAT
    // =====================================

    closeChat() {

        this.panel.hidden = true;

        this.toggle.setAttribute("aria-expanded", "false");

        this.toggle.focus();

    },


    // =====================================
    // 5. SEND MESSAGE
    // =====================================

    sendMessage() {

        const message = this.input.value.trim();

        if (!message) return;

        // Display user message
        this.addMessage(message, "user-message");

        // Clear input
        this.input.value = "";

        // Generate predefined response
        const response = this.getResponse(message);

        // Simulate a short response delay
        window.setTimeout(() => {

            this.addMessage(response, "bot-message");

        }, 350);

    },


    // =====================================
    // 6. ADD MESSAGE TO CHAT
    // =====================================

    addMessage(message, className) {

        const messageElement = document.createElement("div");

        messageElement.className = `ai-message ${className}`;

        // textContent prevents user text from being interpreted as HTML
        messageElement.textContent = message;

        this.messages.appendChild(messageElement);

        // Scroll to latest message
        this.messages.scrollTop = this.messages.scrollHeight;

    },


    // =====================================
    // 7. GENERATE DEMO RESPONSE
    // =====================================

    getResponse(message) {

        const text = message.toLowerCase().trim();


        // Greetings
        if (/\b(hi|hello|hey|good morning|good evening)\b/.test(text)) {

            return "Hey there! 👋 Welcome to JaysTunes. What kind of music are you in the mood for today?";

        }


        // Relaxing music
        if (/\b(relax|relaxing|calm|peaceful|stress|chill)\b/.test(text)) {

            return "🌿 For a relaxing mood, try soft piano, acoustic melodies, ambient sounds and lo-fi beats. Take a deep breath and enjoy your music!";

        }


        // Workout music
        if (/\b(workout|gym|exercise|fitness|running|training)\b/.test(text)) {

            return "💪 Time to get moving! Try energetic EDM, hip-hop, dance music and high-tempo pop to keep your workout going.";

        }


        // Study music
        if (/\b(study|studying|focus|concentrate|concentration|homework|coding)\b/.test(text)) {

            return "📚 For studying or coding, try instrumental music, lo-fi beats, soft piano and ambient soundtracks. These can create a calm listening environment.";

        }


        // Happy music
        if (/\b(happy|happiness|cheerful|joy|positive|good mood)\b/.test(text)) {

            return "😊 Let's make your day brighter! Try upbeat pop, feel-good classics, dance tracks and cheerful acoustic music.";

        }


        // Party music
        if (/\b(party|dance|celebration|club|dj)\b/.test(text)) {

            return "🎉 Party mode activated! Explore EDM, dance-pop, electronic beats and energetic hip-hop.";

        }


        // Sad music
        if (/\b(sad|sadness|heartbreak|emotional|lonely)\b/.test(text)) {

            return "❤️ Music can help you express your feelings. Try emotional acoustic songs, slow pop, soulful melodies and gentle piano music.";

        }


        // Sleep music
        if (/\b(sleep|sleeping|bedtime|insomnia|night)\b/.test(text)) {

            return "🌙 For bedtime, try soft piano, gentle ambient music, nature sounds and slow instrumental tracks. Keep the volume comfortable.";

        }


        // Travel music
        if (/\b(travel|travelling|trip|road trip|driving|journey)\b/.test(text)) {

            return "🚗 For travelling, try road-trip classics, upbeat pop, feel-good music and energetic playlists. Enjoy the journey!";

        }


        // Romance
        if (/\b(romantic|romance|love|couple|date)\b/.test(text)) {

            return "💕 Set a romantic mood with soft acoustic melodies, soulful R&B, love songs and gentle instrumental music.";

        }


        // Genres
        if (/\b(rock|pop|jazz|classical|hip hop|hip-hop|edm|electronic|acoustic|lofi|lo-fi)\b/.test(text)) {

            return "🎧 Great choice! JaysTunes supports different music moods and styles. Explore your preferred genre through the song mixes and featured playlists.";

        }


        // Recommendations
        if (/\b(recommend|recommendation|suggest|suggestion)\b/.test(text)) {

            return "🎵 I'd love to recommend something! Tell me whether you want music for relaxing, studying, working out, travelling, sleeping or partying.";

        }


        // Favourite song
        if (/\b(favourite song|best song|good song|top song)\b/.test(text)) {

            return "🎶 Music is personal! Try exploring Top Global Songs, Popular Hits and Daily Mix on JaysTunes to find something you enjoy.";

        }


        // About the assistant
        if (/\b(who are you|your name|what can you do|about you)\b/.test(text)) {

            return "I'm JaysTunes Assistant ✨ Your music companion! I can suggest music styles, recommend playlists and help you discover songs based on your mood.";

        }


        // About JaysTunes
        if (/\b(jaystunes|this website|this app|music player)\b/.test(text)) {

            return "🎧 JaysTunes is your personal music space. You can explore song mixes, play online music, manage your favourite songs and enjoy a music-focused experience.";

        }


        // Thanks
        if (/\b(thanks|thank you|thankyou)\b/.test(text)) {

            return "You're very welcome! ❤️ Enjoy your music and have a wonderful day with JaysTunes.";

        }


        // Goodbye
        if (/\b(bye|goodbye|see you)\b/.test(text)) {

            return "See you soon! 👋 Keep enjoying your favourite music on JaysTunes.";

        }


        // Help
        if (/\b(help|options|topics)\b/.test(text)) {

            return "I can help you explore these music moods:\n\n🌿 Relaxing music\n💪 Workout music\n📚 Study music\n🎉 Party music\n🌙 Sleep music\n🚗 Travel music\n💕 Romantic music\n\nJust tell me what you're looking for!";

        }


        // Default response
        return "That's interesting! 🎧 I'm currently a demo music assistant. Ask me about relaxing music, workout songs, study playlists, genres or music recommendations.";

    }

};


// =========================================
// 8. INITIALIZE AFTER PAGE LOAD
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    JaysTunesAssistant.init();

});


// Make assistant accessible globally
window.JaysTunesAssistant = JaysTunesAssistant;
