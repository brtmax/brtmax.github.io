const canvas = document.getElementById("bgCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

let Pix_size = 25; // Size of each cell

// Make canvas fill window
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Create 2D grid
function createGrid(rows: number, cols: number, leftX = 0, topY = 0) {
  let grid: any[][] = [];
  for (let i = 0; i < rows; i++) {
    grid[i] = [];
    for (let j = 0; j < cols; j++) {
      const angle = (i / rows) * Math.PI * 2; // initial angle
      grid[i][j] = { x: leftX + i * Pix_size, y: topY + j * Pix_size, angle };
    }
  }
  return grid;
}

// Initialize grid
let rows = Math.ceil(canvas.width / Pix_size);
let cols = Math.ceil(canvas.height / Pix_size);
let grid = createGrid(rows, cols);

// Draw the grid
function drawGrid(grid: any[][]) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  grid.forEach(row => {
    row.forEach(cell => {
      const { x, y, angle } = cell;
      const centerX = x + Pix_size / 2;
      const centerY = y + Pix_size / 2;
      const lineLength = Pix_size / 2;

      // Draw angle line
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(angle) * lineLength,
        centerY + Math.sin(angle) * lineLength
      );
      ctx.strokeStyle = "rgba(0,0,0,0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  });
}

// Animate grid angles to simulate flow
let time = 0;
function animate() {
  time += 0.01;

  grid.forEach((row, i) => {
    row.forEach((cell, j) => {
      // Smooth, Perlin-like motion using sine functions
      cell.angle = Math.sin(i * 0.3 + time) + Math.cos(j * 0.3 + time);
    });
  });

  drawGrid(grid);
  requestAnimationFrame(animate);
}

animate();
