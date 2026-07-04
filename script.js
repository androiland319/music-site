const addBtn = document.getElementById("addSong");
const songs = document.getElementById("songs");
const count = document.getElementById("count");

let total = 0;

addBtn.addEventListener("click", () => {
    total++;

    const li = document.createElement("li");
    li.textContent = "🎵 آهنگ " + total;

    songs.appendChild(li);

    count.textContent = total;
});