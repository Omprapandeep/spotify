console.log("Music Player Loaded");

/* ================= GLOBAL STATE ================= */
let currentFolder = "Aashiqui";
let songList = [];
let currentIndex = 0;
let playlistLoaded = false;
const audio = new Audio();

/* ================= UTIL ================= */
function formatTime(sec) {
    if (!sec || isNaN(sec)) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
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

        loadSongs(currentFolder);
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
        <div class="cards" data-folder="${album.folder}">
            <img src="songs/${album.folder}/cover.jpg">
            <h3>${album.title}</h3>
            <p>${album.description}</p>
        </div>`;
    });

    document.querySelectorAll(".cards").forEach(card => {
        card.addEventListener("click", () => {
            loadSongs(card.dataset.folder);
            document.querySelector(".left").style.left = "0";
        });
    });
}

/* ================= LOAD SONGS ================= */
async function loadSongs(folder) {
    try {
        const res = await fetch(`songs/${folder}/songs.json`);

        if (!res.ok) {
            throw new Error("songs.json not found for " + folder);
        }

         songList = await res.json();

         if (!Array.isArray(songList) || songList.length === 0) {
            throw new Error("No songs found in " + folder);
        }

        currentFolder = folder;
        currentIndex = 0;

        const ul = document.querySelector(".songsalbum ul");
    
if (!ul) {
    console.error("Playlist UI not loaded yet");
    return;
}

        ul.innerHTML = "";

        songList.forEach((song, i) => {
            ul.innerHTML += `
            <li data-index="${i}">
                <span>${song.title}</span>
                <span>${song.artist}</span>
            </li>`;
        });

        document.querySelectorAll(".songsalbum li").forEach(li => {
            li.addEventListener("click", () => playSong(+li.dataset.index));
        });

        playSong(0);

    } catch (err) {
        console.error("Failed to load songs:", err.message);
        alert("This album has no songs configured.");
    }
}

/* ================= PLAY SONG ================= */

  function playSong(index) {
    if (!songList[index]) {
        console.error("Song index invalid:", index);
        return;
    }

    const song = songList[index];
    currentIndex = index;

    audio.src = `songs/${currentFolder}/${song.file}`;
    audio.play();

    document.querySelector(".song-name").innerText = song.title;
    document.querySelector(".song-artist").innerText = song.artist;
    document.querySelector(".info img").src = `songs/${currentFolder}/cover.jpg`;

    play.src = "mysvgs/pause.svg";
}


/* ================= PLAYER CONTROLS ================= */
function setupPlayerControls() {

    play.onclick = () => {
        if (audio.paused) {
            audio.play();
            play.src = "mysvgs/pause.svg";
        } else {
            audio.pause();
            play.src = "mysvgs/playbutton.svg";
        }
    };

    prev.onclick = () => {
        if (currentIndex > 0) playSong(currentIndex - 1);
    };

    next.onclick = () => {
        if (currentIndex < songList.length - 1) playSong(currentIndex + 1);
    };

    audio.ontimeupdate = () => {
        document.querySelector(".timeduration").innerText =
            `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;

        const percent = (audio.currentTime / audio.duration) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        document.querySelector(".seekbar-progress").style.width = percent + "%";
    };

    document.querySelector(".seekbar").onclick = e => {
        const rect = e.currentTarget.getBoundingClientRect();
        audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
    };

    document.querySelector(".range input").oninput = e => {
        audio.volume = e.target.value / 100;
    };

    document.querySelector(".volume img").onclick = e => {
        audio.volume = audio.volume ? 0 : 0.3;
        e.target.src = audio.volume ? "mysvgs/volume.svg" : "mysvgs/mute.svg";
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