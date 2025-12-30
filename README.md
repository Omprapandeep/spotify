🎵 Spotify Clone – Web Music Player

A responsive Spotify-inspired music player built using HTML, CSS, and JavaScript.
This project allows users to browse albums, view song lists with cover images, and play audio seamlessly in the browser.

🔗 Live Demo: https://spotify-om.vercel.app/

🚀 Features

🎶 Play / Pause / Next / Previous song controls

📂 Album-based song loading using JSON

🖼️ Song-wise cover images (no repetition bug)

⏱️ Live seekbar with current time & duration

🔊 Volume control & mute toggle

📱 Responsive sidebar (hamburger menu)

🌐 Fully deployed on Vercel

🛠️ Tech Stack

HTML5 – Structure

CSS3 – Styling & layout

JavaScript (ES6) – Logic & interactivity

JSON – Song & album data

Vercel – Deployment

📁 Project Structure
spotify-clone/
│── index.html
│── style.css
│── script.js
│── albums.json
│── img/
│   ├── 1.jpg
│   ├── 2.jpg
│   └── ...
│── songs/
│   ├── Aashiqui/
│   │   ├── songs.json
│   │   └── *.mp3
│   ├── Diljit/
│   ├── Glory/
│   └── Stree2/
│── mysvgs/

🧠 How It Works

Albums are loaded dynamically from albums.json

Each album has its own songs.json

Song cover images are mapped using explicit paths like:

img/1.jpg
img/2.jpg


Audio is handled using the HTML5 Audio API

No folder-fetching logic (deployment-safe)

🖼️ Image Handling (Important)

✔ Images are stored in a root-level img/ folder
✔ Each song defines its image using:

"cover": "img/1.jpg"


✔ This avoids deployment issues on platforms like Vercel

🌐 Deployment

This project is deployed using Vercel.

👉 Live URL: https://spotify-om.vercel.app/

To deploy your own version:

Push project to GitHub

Import repository into Vercel

Deploy 🚀

📌 Future Improvements

🔍 Search functionality

❤️ Like / favorite songs

📃 Playlist creation

🎨 Dark / Light theme toggle

📱 Better mobile UI
