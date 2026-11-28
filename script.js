function showSurprise() {
  const modal = document.getElementById("surpriseModal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  createHearts();

  const closeButton = modal.querySelector(".close-surprise");
  closeButton.focus();
}

function closeSurprise() {
  const modal = document.getElementById("surpriseModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function showLove() {
  document.getElementById("loveMessage").innerHTML =
    "You are my favourite person, my happiness and my forever! ❤️🥰";
  createHearts();
}

function createHearts() {
  const container = document.getElementById("hearts");

  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.innerHTML = ["❤️", "💕", "💖", "💗", "✨"][
      Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSurprise();
  }
});

setInterval(createHearts, 1800);
