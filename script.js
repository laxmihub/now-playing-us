const currentTrack = document.getElementById("currentTrack");
const currentMessage = document.getElementById("currentMessage");
const tracks = document.querySelectorAll(".track");
const nowPlaying = document.getElementById("lyricsBox");
const progress = document.querySelector(".progress");
const completionMessage = document.getElementById("completionMessage");
const playButton = document.getElementById("playBtn");

let visitedTracks = [];

const names = [
    "ASHISH",
    "ASTHA",
    "LAXMI",
    "SAMEER",
    "SHOBHITA",
    "SHRUTI",
    "UTKARSH",
    "VIDHI",
    "VIVEK"
];

const messages = [
    "the voice note king, sponsored by Dhurandhar",
    "the beloved storyteller who keeps us hooked",
    "taareef karoon kya uski hope u guys like it",
    "adding poetry, perspective and thoughtful questions",
    "the quiet presence, makes sure no text goes unnoticed",
    "the one who started it all, thanks cutie",
    "the playlist curator with hidden gems",
    "shares less, but always worth the wait",
    "the reason this group exists and stays alive"
];

tracks.forEach((track, index) => {

    track.addEventListener("click", () => {

        tracks.forEach(t => t.classList.remove("active"));
        track.classList.add("active");

        if (!visitedTracks.includes(index)) {

    visitedTracks.push(index);

    const percentage = (visitedTracks.length / tracks.length) * 100;

    progress.style.width = percentage + "%";

    if (visitedTracks.length === tracks.length) {
        completionMessage.textContent = "You've listened to everyone.";
        playButton.textContent = "↻ Replay Album";
    }
}

        nowPlaying.classList.remove("show");

        setTimeout(() => {
            currentTrack.textContent = `${index + 1} • ${names[index]}`;
            currentMessage.textContent = messages[index];
            nowPlaying.classList.add("show");
        }, 120);

    });

});
