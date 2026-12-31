const videoInput = document.getElementById("video-input");
const player = document.getElementById("player");
const emptyMessage = document.getElementById("empty-message");

let currentObjectUrl = null;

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
  player.load();
});
