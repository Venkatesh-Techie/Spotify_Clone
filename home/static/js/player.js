document.addEventListener("DOMContentLoaded", function () {
    const songCards = document.querySelectorAll(".song-card");
    const audio = document.getElementById("audioPlayer");

    const footerCover = document.getElementById("footerCover");
    const footerTitle = document.getElementById("footerTitle");
    const footerArtist = document.getElementById("footerArtist");
    const playBtn = document.getElementById("playBtn");
    const playIcon = document.getElementById("playIcon");
    const pauseIcon = document.getElementById("pauseIcon");
    const seekBar = document.getElementById("seekBar");
    const currentTimeEl = document.getElementById("currentTime");
    const durationTimeEl = document.getElementById("durationTime");
    const volumeBar = document.getElementById("volumeBar");

    const nowPlayingEmpty = document.getElementById("nowPlayingEmpty");
    const nowPlayingContent = document.getElementById("nowPlayingContent");
    const npVideo = document.getElementById("npVideo");
    const npCover = document.getElementById("npCover");
    const npTitle = document.getElementById("npTitle");
    const npArtist = document.getElementById("npArtist");

    let currentIndex = -1;
    let isSeeking = false; // Flag to prevent timeupdate from overriding manual drag
    const cardList = Array.from(songCards);

    function formatTime(sec) {
        if (isNaN(sec) || !isFinite(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    }

    function highlightCard(card) {
        cardList.forEach(c => c.classList.remove("playing"));
        if (card) card.classList.add("playing");
    }

    function loadSong(card) {
        const title = card.dataset.title;
        const artist = card.dataset.artist;
        const cover = card.dataset.cover;
        const video = card.dataset.video;
        const audioSrc = card.dataset.audio;

        footerTitle.textContent = title;
        footerArtist.textContent = artist;
        footerCover.src = cover;

        npTitle.textContent = title;
        npArtist.textContent = artist;

        if (nowPlayingEmpty) nowPlayingEmpty.style.display = "none";
        if (nowPlayingContent) nowPlayingContent.style.display = "flex";

        if (video) {
            npVideo.src = video;
            npVideo.style.display = "block";
            npCover.style.display = "none";
        } else {
            npCover.src = cover;
            npCover.style.display = "block";
            npVideo.style.display = "none";
        }

        audio.src = audioSrc;
        audio.play().catch(e => console.log("Playback interrupted:", e));

        currentIndex = cardList.indexOf(card);
        highlightCard(card);
    }

    // --- Audio Event Listeners (Single Source of Truth) ---
    audio.addEventListener("play", () => {
        playIcon.style.display = "none";
        pauseIcon.style.display = "block";
        if (npVideo.src && npVideo.style.display !== "none") {
            npVideo.play().catch(() => {});
        }
    });

    audio.addEventListener("pause", () => {
        playIcon.style.display = "block";
        pauseIcon.style.display = "none";
        if (npVideo.src) npVideo.pause();
    });

    songCards.forEach((card) => {
        card.addEventListener("click", () => loadSong(card));
    });

    playBtn.addEventListener("click", () => {
        if (!audio.src) return;
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });

    document.getElementById("nextBtn").addEventListener("click", () => {
        if (currentIndex < cardList.length - 1) {
            loadSong(cardList[currentIndex + 1]);
        }
    });

    document.getElementById("prevBtn").addEventListener("click", () => {
        if (currentIndex > 0) {
            loadSong(cardList[currentIndex - 1]);
        }
    });

    audio.addEventListener("loadedmetadata", () => {
        durationTimeEl.textContent = formatTime(audio.duration);
    });

    // Update track position while playing ONLY IF user is NOT actively dragging
audio.addEventListener("timeupdate", () => {
    if (audio.duration && !isSeeking) {
        const pct = (audio.currentTime / audio.duration) * 100;
        seekBar.value = pct;
        updateSeekBarFill(pct); // <--- Add this line
        function updateSeekBarFill(pct) {
    seekBar.style.setProperty('--progress', `${pct}%`);
            }
        currentTimeEl.textContent = formatTime(audio.currentTime);

        if (npVideo.src && Math.abs(npVideo.currentTime - audio.currentTime) > 0.3) {
            npVideo.currentTime = audio.currentTime;
        }
    }
});

    // --- DRAG / SEEK CONTROLS FIX ---

    // 1. User starts dragging (mouse or touch)
    seekBar.addEventListener("mousedown", () => { isSeeking = true; });
    seekBar.addEventListener("touchstart", () => { isSeeking = true; });

    // 2. User drags the thumb (updates time readout in real-time without seeking audio yet)
seekBar.addEventListener("input", () => {
    isSeeking = true;
    updateSeekBarFill(seekBar.value); // <--- Add this line
    function updateSeekBarFill(pct) {
    seekBar.style.setProperty('--progress', `${pct}%`);
}
    if (audio.duration) {
        const seekTo = (seekBar.value / 100) * audio.duration;
        currentTimeEl.textContent = formatTime(seekTo);
    }
});

    // 3. User releases the mouse or touch (executes actual seek on audio & video)
    const performSeek = () => {
        if (audio.duration) {
            const targetTime = (seekBar.value / 100) * audio.duration;
            audio.currentTime = targetTime;
            if (npVideo.src) {
                npVideo.currentTime = targetTime;
            }
        }
        isSeeking = false;
    };

    seekBar.addEventListener("change", performSeek);
    seekBar.addEventListener("mouseup", performSeek);
    seekBar.addEventListener("touchend", performSeek);

    // --- Volume Control ---
    volumeBar.addEventListener("input", () => {
        audio.volume = volumeBar.value / 100;
    });
    audio.volume = 0.7;

    audio.addEventListener("ended", () => {
        if (currentIndex < cardList.length - 1) {
            loadSong(cardList[currentIndex + 1]);
        } else {
            highlightCard(null);
        }
    });
});

