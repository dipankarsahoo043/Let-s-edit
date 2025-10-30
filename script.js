// Filter Functionality
const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".video-card");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    cards.forEach(card => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
        setTimeout(() => (card.style.opacity = "1"), 100);
      } else {
        card.style.opacity = "0";
        setTimeout(() => (card.style.display = "none"), 300);
      }
    });
  });
});

// 🎥 Hover Play / Pause
cards.forEach(card => {
  const video = card.querySelector("video");
  card.addEventListener("mouseenter", () => {
    video.currentTime = 0; // restart each time
    video.play();
  });
  card.addEventListener("mouseleave", () => {
    video.pause();
  });
});

// 💡 Lightbox Popup
const lightbox = document.getElementById("lightbox");
const lightboxVideo = document.getElementById("lightboxVideo");
const closeBtn = document.querySelector(".close");

cards.forEach(card => {
  const video = card.querySelector("video");
  card.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxVideo.src = video.querySelector("source").src;
    lightboxVideo.play();
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
  lightboxVideo.pause();
});

window.addEventListener("click", e => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
    lightboxVideo.pause();
  }
});
