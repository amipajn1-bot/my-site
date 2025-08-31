function openTab(tabName) {
    let tabs = document.querySelectorAll(".tab");
    tabs.forEach(tab => tab.style.display = "none");
    document.getElementById(tabName).style.display = "block";
}

let player = document.getElementById("player");

function playMusic(type) {
    let track = "";
    if (type === "calm") {
        track = "/static/music/calm.mp3"; // музыка для "Хочу тишины"
    } else if (type === "my") {
        track = "/static/music/my.mp3"; // твоя музыка
    } else if (type === "own") {
        track = "/static/music/own.mp3"; // загруженная музыка
    }
    player.src = track;
    player.play();
}

function pauseMusic() {
    player.pause();
}

function stopMusic() {
    player.pause();
    player.currentTime = 0;
}
