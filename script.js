// =========================================================
// 1. RENDER ZIGZAG DECORATIVE NAME "ZAINEB"
// =========================================================
function renderZigzagName() {
  const container = document.getElementById("zaineb-zigzag");
  if (!container) return;

  const name = "Zaineb";
  container.innerHTML = "";

  name.split("").forEach((char, index) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.className = "zigzag-letter";
    span.style.animationDelay = `${index * 0.18}s`;
    container.appendChild(span);
  });
}

// =========================================================
// 2. FLOATING HEARTS & ROSES ANIMATION
// =========================================================
function startFloatingElements() {
  const container = document.getElementById("floating-elements");
  if (!container) return;

  const symbols = ["❤️", "🌹", "✨", "💖", "🌺", "🥀"];

  setInterval(() => {
    const el = document.createElement("span");
    el.className = "floating-item";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const left = Math.random() * 100;
    const size = 16 + Math.random() * 20;
    const duration = 7 + Math.random() * 6;

    el.style.left = `${left}%`;
    el.style.fontSize = `${size}px`;
    el.style.animationDuration = `${duration}s`;

    container.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, duration * 1000);
  }, 550);
}

// =========================================================
// 3. YOUTUBE MUSIC INTEGRATION (Dylah Rae - Happy Birthday To My Sister)
// Video ID: VI-vbkFAY-E
// =========================================================
let ytPlayer = null;
let isPlayerReady = false;
let isMusicPlaying = false;
let pendingPlayRequest = false;

// Load YouTube IFrame Player API asynchronously
const tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName("script")[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("youtube-player", {
    height: "200",
    width: "200",
    videoId: "VI-vbkFAY-E",
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: "VI-vbkFAY-E",
      playsinline: 1,
      rel: 0
    },
    events: {
      onReady: function () {
        isPlayerReady = true;
        if (pendingPlayRequest) {
          attemptPlayMusic();
        }
      },
      onStateChange: function (event) {
        if (event.data === YT.PlayerState.PLAYING) {
          isMusicPlaying = true;
          updateMusicUI(true);
        } else if (
          event.data === YT.PlayerState.PAUSED ||
          event.data === YT.PlayerState.ENDED
        ) {
          isMusicPlaying = false;
          updateMusicUI(false);
        }
      }
    }
  });
};

function updateMusicUI(playing) {
  const statusEl = document.getElementById("music-status");
  const btnEl = document.getElementById("music-toggle-btn");
  if (!statusEl || !btnEl) return;

  if (playing) {
    statusEl.textContent = "Playing: Happy Birthday To My Sister 🎶";
    btnEl.textContent = "⏸ Pause Music";
  } else {
    statusEl.textContent = "Tap button to play birthday song 🎵";
    btnEl.textContent = "▶ Play Music";
  }
}

function attemptPlayMusic() {
  if (!isPlayerReady || !ytPlayer) {
    pendingPlayRequest = true;
    updateMusicUI(false);
    return;
  }

  try {
    ytPlayer.unMute();
    ytPlayer.setVolume(100);
    ytPlayer.playVideo();

    // Verify after 900ms whether mobile browser allowed autoplay
    setTimeout(() => {
      if (ytPlayer && typeof ytPlayer.getPlayerState === "function") {
        const state = ytPlayer.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
          isMusicPlaying = true;
          updateMusicUI(true);
        } else {
          isMusicPlaying = false;
          updateMusicUI(false);
        }
      }
    }, 900);
  } catch (err) {
    isMusicPlaying = false;
    updateMusicUI(false);
  }
}

function toggleMusic() {
  if (!isPlayerReady || !ytPlayer) {
    pendingPlayRequest = true;
    return;
  }

  if (isMusicPlaying) {
    ytPlayer.pauseVideo();
  } else {
    ytPlayer.unMute();
    ytPlayer.setVolume(100);
    ytPlayer.playVideo();
  }
}

function pauseBackgroundMusicForVideo() {
  if (isPlayerReady && ytPlayer && isMusicPlaying) {
    ytPlayer.pauseVideo();
  }
}

// =========================================================
// 4. RENDER LARGE PHOTO GALLERY & LIGHTBOX
// =========================================================
function renderPhotoGallery() {
  const gallery = document.getElementById("photo-gallery");
  if (!gallery || typeof OUR_PHOTOS === "undefined") return;

  gallery.innerHTML = "";

  OUR_PHOTOS.forEach((photo, idx) => {
    const card = document.createElement("article");
    card.className = "photo-card";

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || `Memory ${idx + 1} with Zaineb`;
    img.loading = "lazy";

    img.onerror = function () {
      frame.innerHTML = `
        <div class="photo-placeholder">
          <span class="placeholder-icon">🖼️🌹</span>
          <p>Memory Frame #${idx + 1}</p>
          <small>Add "${photo.src}" inside the images folder</small>
        </div>
      `;
    };

    frame.appendChild(img);

    const caption = document.createElement("p");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;

    card.appendChild(frame);
    card.appendChild(caption);

    card.addEventListener("click", () => {
      if (frame.querySelector("img")) {
        openLightbox(photo.src, photo.caption);
      }
    });

    gallery.appendChild(card);
  });
}

// =========================================================
// 5. RENDER VIDEO MEMORIES GALLERY
// =========================================================
function renderVideoGallery() {
  const gallery = document.getElementById("video-gallery");
  if (!gallery || typeof OUR_VIDEOS === "undefined") return;

  gallery.innerHTML = "";

  OUR_VIDEOS.forEach((vid, idx) => {
    const card = document.createElement("article");
    card.className = "video-card";

    const frame = document.createElement("div");
    frame.className = "video-frame";

    if (vid.type === "youtube" && vid.youtubeId) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${vid.youtubeId}?rel=0&playsinline=1`;
      iframe.title = vid.caption || `Video Memory ${idx + 1}`;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
    } else {
      const video = document.createElement("video");
      video.src = vid.src;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      // Pause background birthday song when Zaineb plays a memory video
      video.addEventListener("play", pauseBackgroundMusicForVideo);

      video.addEventListener("error", () => {
        frame.innerHTML = `
          <div class="video-placeholder">
            <span class="placeholder-icon">🎬🌹</span>
            <p>Video Memory #${idx + 1}</p>
            <small>Add "${vid.src}" inside the videos folder</small>
          </div>
        `;
      });

      frame.appendChild(video);
    }

    const caption = document.createElement("p");
    caption.className = "video-caption";
    caption.textContent = vid.caption;

    card.appendChild(frame);
    card.appendChild(caption);
    gallery.appendChild(card);
  });
}

function openLightbox(src, captionText) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  if (!lightbox || !lightboxImg) return;

  lightboxImg.src = src;
  lightboxCaption.textContent = captionText || "";
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (lightbox) lightbox.classList.add("hidden");
}

// =========================================================
// 6. OPEN SURPRISE INTERACTION
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  renderZigzagName();
  startFloatingElements();
  renderPhotoGallery();
  renderVideoGallery();

  const openBtn = document.getElementById("open-surprise-btn");
  const introScreen = document.getElementById("intro-screen");
  const surpriseContent = document.getElementById("surprise-content");
  const musicBar = document.getElementById("music-bar");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightbox = document.getElementById("lightbox");

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      // Trigger music right on user click (best chance for mobile autoplay!)
      attemptPlayMusic();

      // Transition from Intro Curtain to Main Surprise
      introScreen.classList.add("fade-out");
      setTimeout(() => {
        introScreen.classList.add("hidden");
        surpriseContent.classList.remove("hidden");
        musicBar.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 650);
    });
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", toggleMusic);
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
});
