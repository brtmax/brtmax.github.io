document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  if (!canvas || !ctx) return console.error("Canvas not found");

  const Pix_size = 30; // distance between vectors
  let grid = [];

  // Resize canvas and create grid
  
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any transforms
  ctx.scale(dpr, dpr); // scale everything to device pixels

  const rows = Math.ceil(window.innerWidth / Pix_size);
  const cols = Math.ceil(window.innerHeight / Pix_size);

  grid = [];
  for (let i = 0; i < rows; i++) {
    grid[i] = [];
    for (let j = 0; j < cols; j++) {
      const angle = (i / rows) * Math.PI * 2;
      grid[i][j] = { x: i * Pix_size, y: j * Pix_size, angle };
    }
  }
}

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // Draw single vector with small origin dot and arrowhead
  function drawVector(x, y, angle, length) {
    const headLength = length * 0.25; // arrowhead is 25% of length
    const endX = x + Math.cos(angle) * length;
    const endY = y + Math.sin(angle) * length;

    // Draw line
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = "rgba(0,0,0,0.6)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw arrowhead
    const arrowAngle = Math.PI / 6; // 30 degrees
    const arrowX1 = endX - headLength * Math.cos(angle - arrowAngle);
    const arrowY1 = endY - headLength * Math.sin(angle - arrowAngle);
    const arrowX2 = endX - headLength * Math.cos(angle + arrowAngle);
    const arrowY2 = endY - headLength * Math.sin(angle + arrowAngle);

    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(arrowX1, arrowY1);
    ctx.lineTo(arrowX2, arrowY2);
    ctx.lineTo(endX, endY);
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fill();

    // Small origin dot
    ctx.beginPath();
    ctx.arc(x, y, 1, 0, Math.PI * 2); // 1px dot
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fill();
  }

  // Draw the whole grid
  function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    grid.forEach(row => {
      row.forEach(cell => {
        drawVector(cell.x + Pix_size / 2, cell.y + Pix_size / 2, cell.angle, Pix_size * 0.4);
      });
    });
  }

  // Animate vector angles
  let time = 0;
  function animate() {
    time += 0.01;
    grid.forEach((row, i) => {
      row.forEach((cell, j) => {
        // Smooth, flowing field
        cell.angle = Math.sin(i * 0.3 + time) + Math.cos(j * 0.3 + time);
      });
    });
    drawGrid();
    requestAnimationFrame(animate);
  }

  animate();
});

