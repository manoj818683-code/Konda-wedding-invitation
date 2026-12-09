(() => {
  const data = window.INVITATION_DATA || {};
  const doorScreen = document.getElementById("doorScreen");
  const invitation = document.getElementById("invitation");
  const openButton = document.getElementById("openButton");
  const music = document.getElementById("weddingMusic");
  const musicButton = document.getElementById("musicButton");

  const mapUrl = (directUrl, query) => {
    if (typeof directUrl === "string" && directUrl.trim()) return directUrl.trim();
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query || "");
  };
  document.getElementById("weddingMap").href = mapUrl(data.weddingMapUrl, data.weddingMapQuery);
  document.getElementById("dinnerMap").href = mapUrl(data.dinnerMapUrl, data.dinnerMapQuery);

  openButton.addEventListener("click", async () => {
    if (openButton.disabled) return;
    openButton.disabled = true;
    doorScreen.classList.add("opening");
    // Start audio directly from the user's tap to satisfy mobile-browser autoplay rules.
    try {
      music.volume = 0.55;
      await music.play();
      musicButton.classList.remove("paused");
      musicButton.setAttribute("aria-label", "సంగీతం ఆపండి");
    } catch (error) {
      // If the music file is missing or playback is blocked, the invitation still opens.
      musicButton.classList.add("paused");
      musicButton.setAttribute("aria-label", "సంగీతం ప్రారంభించండి");
    }
    window.setTimeout(() => {
      doorScreen.classList.add("hide");
      invitation.classList.add("visible");
      invitation.setAttribute("aria-hidden", "false");
      document.body.style.background = "#fff9eb";
      window.setTimeout(() => doorScreen.remove(), 1800);
    }, 1450);
  });

  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicButton.classList.remove("paused");
        musicButton.setAttribute("aria-label", "సంగీతం ఆపండి");
      } catch (error) {
        musicButton.classList.add("paused");
        musicButton.setAttribute("aria-label", "సంగీతం ప్రారంభించండి");
      }
    } else {
      music.pause();
      musicButton.classList.add("paused");
      musicButton.setAttribute("aria-label", "సంగీతం ప్రారంభించండి");
    }
  });
})();
