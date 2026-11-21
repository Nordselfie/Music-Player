// @ts-ignore
const { invoke } = window.__TAURI__.core;

let RepeatButton;
let RepeatState = 0; //0 = no repeat 1 = repeat song 2 = repeat playlist
const RepeatButtonURLs = ["url('Assets/Repeat.svg')", "url('Assets/Repeat.svg')", "url('Assets/Repeat1.svg')"]

let ShuffleButton;
let isShuffling = false;

let PauseButton;
let isPlaying = false;
let PausedURL = "url('Assets/Pause.svg')";
let ResumeURL = "url('Assets/Resume.svg')";

function updateRepeatIcon() {
  RepeatButton.style.backgroundImage = RepeatButtonURLs[RepeatState];
  RepeatButton.style.opacity = RepeatState === 0 ? "0.15" : "1";
  RepeatButton.style.outlineColor = RepeatState === 0 ? "transparent" : "rgba(0,0,0,.5)";
}

async function RepeatSong() {
  if (RepeatState === 2) { RepeatState = 0; }
  else { RepeatState++; }
  updateRepeatIcon();
}

function updateShuffleIcon() {
  ShuffleButton.style.opacity = isShuffling ? "1" : "0.15";
  ShuffleButton.style.outlineColor = isShuffling ? "rgba(0,0,0,.5)" : "transparent";
}
async function ToggleShuffle() {
  isShuffling = !isShuffling;
  updateShuffleIcon();
}

function updatePauseIcon() {
  PauseButton.style.backgroundImage = isPlaying ? PausedURL : ResumeURL;
}
async function toggleMusic() {
  isPlaying = !isPlaying;
  updatePauseIcon();
}

window.addEventListener("DOMContentLoaded", () => {
  PauseButton = document.querySelector("#pauseButton");
  RepeatButton = document.querySelector("#repeatButton");
  ShuffleButton = document.querySelector("#shuffleButton");

  updatePauseIcon();
  updateRepeatIcon();
  updateShuffleIcon();

  PauseButton.addEventListener("click", toggleMusic);
  RepeatButton.addEventListener("click", RepeatSong);
  ShuffleButton.addEventListener("click", ToggleShuffle);
});
