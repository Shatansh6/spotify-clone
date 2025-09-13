async function getsongs() {
  let a = await fetch("http://127.0.0.1:5500/songs/");
  let response = await a.text();
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  let songs = [];

  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href); // ✅ full URL saved
    }
  }
  return songs;
}

let audio = new Audio();
let playBtn = document.getElementById("playpause");
const playmusic = (track) => {
  audio.src = track; 
  audio.play();
  playBtn.src = "pause.svg";
let fileName = track.split("/").pop().replace(".mp3", "");
document.querySelector(".songinfo").innerHTML = fileName;
  document.querySelector(".songtime").innerHTML = "00:00/00:00"
};

async function main() {
  let songs = await getsongs();
  let songul = document.querySelector(".songlist ul");

  for (const song of songs) {
    let fileName = song.split("/").pop().replace(".mp3", ""); // just file name
    let safeClass = fileName.replaceAll(" ", "_").replace(/[^\w-]/g, ""); // safe CSS class

    songul.innerHTML += `
      <li data-song="${song}">
        <img class="music" src="music.svg" alt="" />
        <div class="musicbar">
          <div class="title">${fileName}</div>
          <div class="singername">Singer Name</div>
        </div>
        <div class="playnow">
          <span>Play Now</span>
          <img class="invert" src="play.svg" alt="" />
        </div>
      </li>`;
  }

  // ✅ Attach click listeners to all <li>
  Array.from(document.querySelector(".songlist").getElementsByTagName("li"))
    .forEach(e => {
      e.addEventListener("click", () => {
        let songUrl = e.getAttribute("data-song"); // get the full URL from data attribute
        console.log("Playing:", songUrl);
        playmusic(songUrl);
      });
    });
 

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      playBtn.src = "pause.svg";
    } else {
      audio.pause();
      playBtn.src = "play.svg";
    }
  });
  function secondsToMinutes(seconds) {
  if (isNaN(seconds)) return "00:00";
  let mins = Math.floor(seconds / 60);
  let secs = Math.floor(seconds % 60);
  if (secs < 10) secs = "0" + secs;
  if (mins < 10) mins = "0" + mins;
  return `${mins}:${secs}`;
}
  audio.addEventListener("timeupdate", () => {
  console.log(audio.currentTime, audio.duration);
  document.querySelector(".songtime").innerHTML = 
    `${secondsToMinutes(audio.currentTime)}/${secondsToMinutes(audio.duration)}`;
});
}

main();
