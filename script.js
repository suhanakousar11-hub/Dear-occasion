
const invitation = document.getElementById("invitation");
const seal = document.getElementById("seal");
const sparkles = document.getElementById("sparkles");
const doors = document.getElementById("doors");

let started = false;

function createSparkles() {
  for (let i = 0; i < 45; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";

    sparkle.style.left = (45 + Math.random() * 10) + "%";
    sparkle.style.top = (43 + Math.random() * 10) + "%";

    sparkle.style.setProperty(
      "--x",
      (Math.random() * 240 - 120) + "px"
    );

    sparkle.style.setProperty(
      "--y",
      (Math.random() * 240 - 120) + "px"
    );

    sparkles.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1800);
  }
}

seal.addEventListener("click", () => {
  if (started) return;
  started = true;

  invitation.classList.add("active");
  createSparkles();

  // 1. Seal fades away
  setTimeout(() => {
    invitation.classList.add("seal-fade");
  }, 1200);

  // 2. Ribbon opens
  setTimeout(() => {
    invitation.classList.add("bow-open");
  }, 2300);

  // 3. Flowers fall
  setTimeout(() => {
    invitation.classList.add("flowers-fall");
  }, 3500);

  // 4. Doors appear
  setTimeout(() => {
    doors.classList.add("visible");
  }, 5000);

  // 5. Doors open
  setTimeout(() => {
    doors.classList.add("open");
  }, 5300);

  // 6. Original invitation appears
  setTimeout(() => {
    invitation.classList.add("show-background");
  }, 7300);

  // Remove doors after they open
  setTimeout(() => {
    doors.style.display = "none";
  }, 8800);
});
