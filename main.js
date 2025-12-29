console.log("Music Player Loaded");

/* ================= GLOBAL STATE ================= */
let songList = [];
let images = [];
let currentIndex = 0;
let currentFolder = "Aashiqui";
let playlistLoaded = false;
const currentsong = new Audio();

/* ================= UTIL ================= */
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/* ================= IMAGE LOGIC (RESTORED) ================= */
async function img() {
    try {
        const res = await fetch("img");
        const text = await res.text();

        const div = document.createElement("div");
        div.innerHTML = text;

        const anchors = div.getElementsByTagName("a");
        const list = [];

        for (let a of anchors) {
            if (a.href.endsWith(".jpg")) {
                list.push(a.href);
            }
        }
        return list;

    } catch (err) {
        console.error("Image load failed", err);
        return [];
    }
}

/* ================= MY PLAYLIST ================= */
async function setupMyPlaylist() {
    const btn = document.getElementById("myplalist");
    const container = document.getElementById("om");

    btn.addEventListener("click", async () => {

        if (!playlistLoaded) {
            const res = await fetch("change.html");
            container.innerHTML = await res.text();
            await new Promise(r => setTimeout(r, 0));

            setupPlayerControls();
            setupSidebar();
            playlistLoaded = true;
        }

        await loadSongs(currentFolder);
        document.querySelector(".left").style.left = "0";
    });
}

/* ================= LOAD ALBUMS ================= */
async function loadAlbums() {
    const albums = await (await fetch("albums.json")).json();
    const container = document.querySelector(".container");
    container.innerHTML = "";

    albums.forEach(album => {
        container.innerHTML += `
        <div class="cards  border-radius" data-folder="${album.folder}">
            <img class="border-radius" src="songs/${album.folder}/cover.jpg">
            <div class=" tit hover"> ${album.title}</div>
            <p class="smallfont hover lightgrey">${album.description}</p>
        </div>`;
    });

    document.querySelectorAll(".cards").forEach(card => {
        card.addEventListener("click", async () => {
            await loadSongs(card.dataset.folder);
            document.querySelector(".left").style.left = "0";
        });
    });
}

/* ================= LOAD SONGS ================= */
async function loadSongs(folder) {
    try {
        const res = await fetch(`songs/${folder}/songs.json`);
        if (!res.ok) throw new Error("songs.json not found");

        songList = await res.json();
        if (!songList.length) throw new Error("No songs");

        currentFolder = folder;
        currentIndex = 0;

        images = await img(); // 👈 image logic restored

        const ul = document.querySelector(".songsalbum ul");
        if (!ul) return;

        ul.innerHTML = "";

        songList.forEach((song, i) => {
            ul.innerHTML += `
            <li data-index="${i}">
                <div class="flex">
                    <img src="${images[i] || `songs/${folder}/cover.jpg`}">
                    <div class="albuminfo">
                        <span>${song.title}</span>
                        <span class="greyhover">${song.artist}</span>
                    </div>
                </div>
                <img class="invert albumsvg" src="mysvgs/play.svg">
            </li>`;
        });

        document.querySelectorAll(".songsalbum li").forEach(li => {
            li.addEventListener("click", () => playmusic(+li.dataset.index));
        });

        playmusic(0);

    } catch (err) {
        console.error("loadSongs failed:", err.message);
    }
}

/* ================= PLAY SONG ================= */
function playmusic(index, pause = false) {
    if (!songList[index]) return;

    const song = songList[index];
    currentIndex = index;

    currentsong.src = `songs/${currentFolder}/${song.file}`;

    if (!pause) {
        currentsong.play();
        play.src = "mysvgs/pause.svg";
    }

    document.querySelector(".timeduration").innerHTML = "00:00 / 00:00";

    const nameEl = document.querySelector(".song-name");
    const artistEl = document.querySelector(".song-artist");
    const imgEl = document.querySelector(".info img");

    if (nameEl) nameEl.innerText = song.title;
    if (artistEl) artistEl.innerText = song.artist;
    if (imgEl) imgEl.src = images[index] || `songs/${currentFolder}/cover.jpg`;
}

/* ================= PLAYER CONTROLS ================= */
function setupPlayerControls() {

    play.onclick = () => {
        if (currentsong.paused) {
            currentsong.play();
            play.src = "mysvgs/pause.svg";
        } else {
            currentsong.pause();
            play.src = "mysvgs/playbutton.svg";
        }
    };

    prev.onclick = () => {
        if (currentIndex > 0) playmusic(currentIndex - 1);
    };

    next.onclick = () => {
        if (currentIndex < songList.length - 1)
            playmusic(currentIndex + 1);
    };

    currentsong.ontimeupdate = () => {
        const percent = (currentsong.currentTime / currentsong.duration) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        document.querySelector(".seekbar-progress").style.width = percent + "%";
        document.querySelector(".timeduration").innerHTML =
            `${secondsToMinutesSeconds(currentsong.currentTime)} / ${secondsToMinutesSeconds(currentsong.duration)}`;
    };

    document.querySelector(".seekbar").onclick = e => {
        const rect = e.currentTarget.getBoundingClientRect();
        currentsong.currentTime =
            ((e.clientX - rect.left) / rect.width) * currentsong.duration;
    };

    document.querySelector(".range input").oninput = e => {
        currentsong.volume = e.target.value / 100;
    };

    document.querySelector(".volume img").onclick = e => {
        currentsong.volume = currentsong.volume ? 0 : 0.3;
        e.target.src = currentsong.volume
            ? "mysvgs/volume.svg"
            : "mysvgs/mute.svg";
    };
}

/* ================= SIDEBAR ================= */
function setupSidebar() {
    document.querySelector(".hamburgar img").onclick =
        () => document.querySelector(".left").style.left = "0";

    document.querySelector(".close img").onclick =
        () => document.querySelector(".left").style.left = "-100%";
}

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", () => {
    loadAlbums();
    setupMyPlaylist();
});
