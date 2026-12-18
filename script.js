const invitation = document.getElementById("invitation");
const seal = document.getElementById("seal");
const sparkles = document.getElementById("sparkles");
const doors = document.getElementById("doors");

let started = false;

function createSparkles() {
  sparkles.innerHTML = "";

  for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");
    star.className = "sparkle";

    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 110;

    star.style.left = "49%";
    star.style.top = "44%";
    star.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    star.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

    sparkles.appendChild(star);
    setTimeout(() => star.remove(), 1800);
  }
}

/* SEAL CLICK */

seal.addEventListener("click", () => {
  if (started) return;
  started = true;

  invitation.classList.add("active");
  createSparkles();

  setTimeout(() => invitation.classList.add("seal-fade"), 1200);
  setTimeout(() => invitation.classList.add("bow-open"), 2300);
  setTimeout(() => invitation.classList.add("flowers-fall"), 3500);
  setTimeout(() => doors.classList.add("visible"), 4000);
  setTimeout(() => doors.classList.add("open"), 4300);
  setTimeout(() => invitation.classList.add("show-background"), 5500);
});


/* SCRATCH TO REVEAL */

const canvas = document.getElementById("scratchCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");

  let scratching = false;
  let revealed = false;
  let lastX = 0;
  let lastY = 0;
    let scratchCount = 0;
  let scratchProgress = 0;

  function drawScratchHeart() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#c5b18a";
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "#244b35";
    ctx.textAlign = "center";
    ctx.font = "13px Georgia";
    ctx.fillText(
      "Our Special Day",
      rect.width / 2,
      rect.height / 2 - 8
    );

    ctx.font = "bold 15px Georgia";
    ctx.fillText(
      "COMING SOON",
      rect.width / 2,
      rect.height / 2 + 18
    );
  }

  drawScratchHeart();


  /* GOLDEN SHIMMER */

  function popShimmer() {
    const card = document.querySelector(".heart-card");
    if (!card) return;

    for (let i = 0; i < 65; i++) {
      const star = document.createElement("span");
      star.className = "shimmer";

      const angle = Math.random() * Math.PI * 2;
      const distance = 45 + Math.random() * 115;

      star.style.left = "50%";
      star.style.top = "50%";

      star.style.setProperty(
        "--x",
        `${Math.cos(angle) * distance}px`
      );

      star.style.setProperty(
        "--y",
        `${Math.sin(angle) * distance}px`
      );

      card.appendChild(star);

      setTimeout(() => star.remove(), 1500);
    }
  }


  /* CHECK SCRATCH PROGRESS */

  function checkReveal() {
    if (revealed) return;

    const imageData = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let erased = 0;
    let total = 0;

    // Check a sample of pixels for better performance.
    for (let i = 3; i < imageData.length; i += 64) {
      total++;

      if (imageData[i] < 50) {
        erased++;
      }
    }

    const percentage = erased / total;

    // Reveal after 45% scratching.
    if (percentage >= 0.98 && scratchCount >= 3) {
      revealed = true;
      scratching = false;

      document.getElementById("sectionHeading").textContent =
        "Our Forever Begins";

      document.getElementById("scratchHint").textContent =
        "✧ SAVE THE DATE ✧";

      document.querySelector(".scratch-card").classList.add("revealed");

      canvas.style.transition = "opacity 0.8s ease";
      canvas.style.opacity = "0";

      setTimeout(() => {
        canvas.style.display = "none";

        // Golden shimmer after revealing.
        popShimmer();

      }, 800);
    }
  }

function createScratchSparkle(x, y) {
  const card = document.querySelector(".heart-card");

  for (let i = 0; i < 3; i++) {
    const star = document.createElement("span");
    star.className = "scratch-sparkle";

    star.style.left = `${x}px`;
    star.style.top = `${y}px`;

    star.style.setProperty("--x", `${Math.random() * 30 - 15}px`);
    star.style.setProperty("--y", `${Math.random() * 30 - 15}px`);

    card.appendChild(star);

    setTimeout(() => star.remove(), 850);
  }
}
  

  /* SCRATCH FUNCTION */

  function scratch(e) {
    if (revealed || !scratching) return;
    document.getElementById("sectionHeading").textContent =
  "Our Forever Begins";

document.getElementById("scratchHint").textContent =
  "✧ SAVE THE DATE ✧";

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
createScratchSparkle(x, y);
    ctx.globalCompositeOperation = "destination-out";

    ctx.lineWidth = 48;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    lastX = x;
    lastY = y;

    ctx.globalCompositeOperation = "source-over";

    checkReveal();
  }


  /* MOUSE AND MOBILE TOUCH */

  canvas.addEventListener("pointerdown", (e) => {
    if (revealed) return;

    scratching = true;

    const rect = canvas.getBoundingClientRect();

    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;

    canvas.setPointerCapture(e.pointerId);

    scratch(e);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (scratching) {
      scratch(e);
    }
  });

  canvas.addEventListener("pointerup", () => {
  if (scratching) {
    scratchCount++;

    scratching = false;

    if (scratchCount >= 3) {
      checkReveal();
    }
  }
});

  canvas.addEventListener("pointercancel", () => {
    scratching = false;
  });
}

/* LIVE WEDDING COUNTDOWN */

const weddingDate = new Date(2029, 0, 26, 0, 0, 0).getTime();

function updateWeddingCountdown() {

  const now = new Date().getTime();
  const difference = weddingDate - now;

  const days = Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((difference / (1000 * 60)) % 60));
  const seconds = Math.max(0, Math.floor((difference / 1000) % 60));

  document.getElementById("days").textContent =
    String(days).padStart(3, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateWeddingCountdown();
setInterval(updateWeddingCountdown, 1000);
const weddingSong = document.getElementById("weddingSong");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

seal.addEventListener("click", async () => {
  try {
    await weddingSong.play();
    musicPlaying = true;
    musicBtn.textContent = "♫";
  } catch (error) {
    console.log("Music could not autoplay");
  }
});

musicBtn.addEventListener("click", async () => {
  if (musicPlaying) {
    weddingSong.pause();
    musicPlaying = false;
    musicBtn.textContent = "♪";
  } else {
    try {
      await weddingSong.play();
      musicPlaying = true;
      musicBtn.textContent = "♫";
    } catch (error) {
      console.log("Unable to play music");
    }
  }
});