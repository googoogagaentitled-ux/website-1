const videoInput = document.getElementById("video-input");
const player = document.getElementById("player");
const emptyMessage = document.getElementById("empty-message");
const pauseLink = document.getElementById("pause-link");

let currentObjectUrl = null;
let hasPlayed = false;

videoInput.addEventListener("change", () => {
  const file = videoInput.files && videoInput.files[0];
  if (!file) {
    return;
  }

  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
  }

  currentObjectUrl = URL.createObjectURL(file);
  player.src = currentObjectUrl;
  player.hidden = false;
  emptyMessage.hidden = true;
  pauseLink.hidden = true;
  hasPlayed = false;
  player.load();
});

player.addEventListener("pause", () => {
  if (!player.hidden && hasPlayed && !player.ended) {
    pauseLink.hidden = false;
  }
});

player.addEventListener("play", () => {
  hasPlayed = true;
  pauseLink.hidden = true;
});

player.addEventListener("ended", () => {
  pauseLink.hidden = true;
});
