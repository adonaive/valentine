const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

yesBtn.addEventListener("click", function() {
    message.innerText = "I knew you'd say YES 💖";
});

noBtn.addEventListener("mouseover", function() {

    const container = document.querySelector(".container");

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    const randomX = Math.floor(Math.random() * (containerWidth - noBtn.offsetWidth));
    const randomY = Math.floor(Math.random() * (containerHeight - noBtn.offsetHeight));

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});
// Falling hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (10 + Math.random() * 30) + "px";
    heart.style.animationDuration = (3 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// create a heart every 300ms
setInterval(createHeart, 300);
