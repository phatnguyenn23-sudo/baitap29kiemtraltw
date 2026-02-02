let angle = 0;
let isRunning = true;

const carousel = document.getElementById("carousel");

function rotate() {
    if (isRunning) {
        angle += 0.3;
        carousel.style.transform = `rotateY(${angle}deg)`;
    }
    requestAnimationFrame(rotate);
}

carousel.addEventListener("mouseenter", () => {
    isRunning = false;
});

carousel.addEventListener("mouseleave", () => {
    isRunning = true;
});

rotate();
