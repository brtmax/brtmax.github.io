(function () {
    const NUM_FLAKES = 80; // keep it minimal
    const container = document.getElementById("snow-container");
    if (!container) return;

    for (let i = 0; i < NUM_FLAKES; i++) {
        const flake = document.createElement("div");
        flake.className = "snowflake";
        flake.textContent = "•"; // subtle round dot instead of ❄

        // random horizontal start position
        flake.style.left = Math.random() * 100 + "vw";

        // subtle randomness for speed and size
        const size = 0.4 + Math.random() * 0.8;
        flake.style.fontSize = size + "rem";

        const duration = 6 + Math.random() * 6;
        flake.style.animationDuration = duration + "s";

        container.appendChild(flake);
    }
})();
