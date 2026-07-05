/* ==========================================================================
   Bouncing Balls Playground - Premium JavaScript Physics Engine
   ========================================================================== */

/**
 * Class representing a single Bouncing Ball
 */
class Ball {
  /**
   * Create a ball
   * @param {number} x - Initial horizontal position
   * @param {number} y - Initial vertical position
   * @param {number} vx - Horizontal velocity
   * @param {number} vy - Vertical velocity
   * @param {number} radius - Ball radius
   * @param {string} color - Ball color string (HSL format)
   */
  constructor(x, y, vx, vy, radius, color) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.radius = radius;
    this.color = color;
    this.flashTimer = 0; // Tracks frames for collision shockwave animation
  }

  /**
   * Render the ball and its shockwave on the canvas
   * @param {CanvasRenderingContext2D} ctx - Canvas drawing context
   * @param {boolean} isDarkMode - Current visual mode
   */
  draw(ctx, isDarkMode) {
    ctx.save();
    
    // Draw expanding shockwave if the ball recently collided
    if (this.flashTimer > 0) {
      ctx.beginPath();
      // Radius expands as timer counts down
      const shockRadius = this.radius + (10 - this.flashTimer) * 4;
      ctx.arc(this.x, this.y, shockRadius, 0, Math.PI * 2);
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2;
      // Opacity fades out with timer decay
      ctx.globalAlpha = this.flashTimer / 10;
      ctx.stroke();
      ctx.globalAlpha = 1.0;
    }

    // Configure neon glow shadows for premium aesthetics
    if (isDarkMode) {
      // Glow is stronger during collision flash
      ctx.shadowBlur = this.flashTimer > 0 ? 30 : 15;
      ctx.shadowColor = this.color;
    } else {
      // Light Mode gets soft shadows
      ctx.shadowBlur = this.flashTimer > 0 ? 15 : 6;
      ctx.shadowColor = this.flashTimer > 0 ? this.color : 'rgba(0, 0, 0, 0.15)';
    }

    // Draw solid core
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();

    ctx.restore();
  }

  /**
   * Update ball position and velocity based on simulation parameters
   * @param {number} width - Canvas width
   * @param {number} height - Canvas height
   * @param {boolean} gravityEnabled - Gravity toggle status
   * @param {number} speedFactor - Simulation speed multiplier
   */
  update(width, height, gravityEnabled, speedFactor) {
    // 1. Apply gravity (acceleration downward) if enabled
    if (gravityEnabled) {
      this.vy += 0.25 * speedFactor;
    }

    // 2. Advance ball position according to velocity and speed slider
    this.x += this.vx * speedFactor;
    this.y += this.vy * speedFactor;

    // 3. Handle wall collisions with energy conservation/damping
    const restitution = gravityEnabled ? 0.82 : 1.0; // Damped bounce with gravity, elastic without
    const friction = gravityEnabled ? 0.985 : 1.0;   // Rolling friction on floor under gravity

    // Horizontal wall bounces
    if (this.x - this.radius < 0) {
      this.x = this.radius;
      this.vx = -this.vx * restitution;
    } else if (this.x + this.radius > width) {
      this.x = width - this.radius;
      this.vx = -this.vx * restitution;
    }

    // Vertical wall bounces
    if (this.y - this.radius < 0) {
      this.y = this.radius;
      this.vy = -this.vy * restitution;
    } else if (this.y + this.radius > height) {
      this.y = height - this.radius;
      this.vy = -this.vy * restitution;
      
      // Horizontal slide friction
      this.vx *= friction;

      // Stop microscopic jittering when settling on the floor
      if (gravityEnabled && Math.abs(this.vy) < 0.2) {
        this.vy = 0;
      }
    }

    // Decay the shockwave collision flash timer
    if (this.flashTimer > 0) {
      this.flashTimer--;
    }
  }
}

/* ==========================================================================
   Simulation Setup & State
   ========================================================================== */

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// DOM Elements
const ballCountEl = document.getElementById('ball-count');
const fpsCountEl = document.getElementById('fps-count');
const btnAdd = document.getElementById('btn-add');
const btnRemove = document.getElementById('btn-remove');
const btnRandomColors = document.getElementById('btn-random-colors');
const btnPause = document.getElementById('btn-pause');
const txtPause = document.getElementById('txt-pause');
const iconPause = document.getElementById('icon-pause');
const iconPlay = document.getElementById('icon-play');
const toggleGravity = document.getElementById('toggle-gravity');
const toggleTrails = document.getElementById('toggle-trails');
const toggleTheme = document.getElementById('toggle-theme');
const sliderSpeed = document.getElementById('slider-speed');
const speedVal = document.getElementById('speed-val');
const controlPanel = document.getElementById('control-panel');

// Simulation parameters
const balls = [];
let running = true;
let gravityEnabled = false;
let trailsEnabled = true;
let isDarkMode = true;
let speedFactor = 1.0;

// FPS tracking state
let lastTime = performance.now();
let frameCount = 0;
let fpsTimer = 0;

// Mouse/Touch Interaction state
const mouse = {
  x: 0,
  y: 0,
  isActive: false
};

/* ==========================================================================
   Utility Functions
   ========================================================================== */

/**
 * Generate a random number in a given range
 */
function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Generate a vibrant HSL color for neon aesthetics
 */
function generateVibrantColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 95%, 60%)`;
}

/**
 * Resize the canvas dynamically to fill the viewport
 */
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas(); // Run once initially

/* ==========================================================================
   Core Simulation Logic
   ========================================================================== */

/**
 * Create a new ball with random size, speed, and location
 */
function addBall(x = null, y = null) {
  const radius = randomRange(12, 32);
  
  // Set position or spawn randomly away from edge
  const px = x !== null ? x : randomRange(radius, canvas.width - radius);
  const py = y !== null ? y : randomRange(radius, canvas.height - radius);

  // Set randomized starting velocities
  const angle = Math.random() * Math.PI * 2;
  const speed = randomRange(2, 5);
  const vx = Math.cos(angle) * speed;
  const vy = Math.sin(angle) * speed;

  const color = generateVibrantColor();
  
  balls.push(new Ball(px, py, vx, vy, radius, color));
  updateStats();
}

/**
 * Remove the oldest spawned ball
 */
function removeBall() {
  if (balls.length > 0) {
    balls.shift(); // Remove first element
    updateStats();
  }
}

/**
 * Randomize all existing ball colors instantly
 */
function randomizeColors() {
  balls.forEach(ball => {
    ball.color = generateVibrantColor();
  });
}

/**
 * Sync ball counter badge in the panel UI
 */
function updateStats() {
  ballCountEl.textContent = balls.length;
}

/**
 * Resolve overlapping balls and exchange elastic velocities (2D physics impulse)
 */
function resolveCollisions() {
  const total = balls.length;
  for (let i = 0; i < total; i++) {
    for (let j = i + 1; j < total; j++) {
      const ballA = balls[i];
      const ballB = balls[j];

      // Calculate distance between centers
      const dx = ballB.x - ballA.x;
      const dy = ballB.y - ballA.y;
      const distance = Math.hypot(dx, dy);
      const minDistance = ballA.radius + ballB.radius;

      // If overlapping, trigger elastic bounce mechanics
      if (distance < minDistance) {
        // Prevent division by zero if balls are exactly centered
        const dist = distance === 0 ? 0.01 : distance;
        
        // 1. Positional correction: separate balls to avoid clipping stuck states
        const overlap = minDistance - dist;
        const normalX = dx / dist;
        const normalY = dy / dist;

        // Weight separation by ball mass (represented by radius)
        const massSum = ballA.radius + ballB.radius;
        const ratioA = ballB.radius / massSum;
        const ratioB = ballA.radius / massSum;

        ballA.x -= normalX * overlap * ratioA;
        ballA.y -= normalY * overlap * ratioA;
        ballB.x += normalX * overlap * ratioB;
        ballB.y += normalY * overlap * ratioB;

        // 2. Elastic momentum transfer along the collision normal
        // Define normal (n) and tangent (t) vectors
        const nx = normalX;
        const ny = normalY;
        const tx = -ny;
        const ty = nx;

        // Dot product velocities onto normal and tangent vectors
        const dpNormA = ballA.vx * nx + ballA.vy * ny;
        const dpTanA = ballA.vx * tx + ballA.vy * ty;
        const dpNormB = ballB.vx * nx + ballB.vy * ny;
        const dpTanB = ballB.vx * tx + ballB.vy * ty;

        // Solve standard 1D elastic collisions using radius as mass
        const m1 = ballA.radius;
        const m2 = ballB.radius;

        const newNormA = (dpNormA * (m1 - m2) + 2 * m2 * dpNormB) / (m1 + m2);
        const newNormB = (dpNormB * (m2 - m1) + 2 * m1 * dpNormA) / (m1 + m2);

        // Reconstruct velocities
        ballA.vx = newNormA * nx + dpTanA * tx;
        ballA.vy = newNormA * ny + dpTanA * ty;
        ballB.vx = newNormB * nx + dpTanB * tx;
        ballB.vy = newNormB * ny + dpTanB * ty;

        // Trigger flash glow shockwaves
        ballA.flashTimer = 10;
        ballB.flashTimer = 10;
      }
    }
  }
}

/**
 * Handle mouse cursor repulsion fields
 */
function handleMouseInteraction() {
  if (!mouse.isActive) return;

  const interactionRadius = 150;
  
  balls.forEach(ball => {
    const dx = ball.x - mouse.x;
    const dy = ball.y - mouse.y;
    const distance = Math.hypot(dx, dy);

    if (distance < interactionRadius) {
      // Repulsion force falls off with distance
      const force = (interactionRadius - distance) / interactionRadius;
      const angle = Math.atan2(dy, dx);
      
      // Accelerate the ball away from the mouse
      const pushStrength = 0.55;
      ball.vx += Math.cos(angle) * force * pushStrength;
      ball.vy += Math.sin(angle) * force * pushStrength;

      // Restrict velocity ceilings under cursor push to prevent launch clipping
      const speed = Math.hypot(ball.vx, ball.vy);
      const speedCap = 14;
      if (speed > speedCap) {
        ball.vx = (ball.vx / speed) * speedCap;
        ball.vy = (ball.vy / speed) * speedCap;
      }
    }
  });
}

/* ==========================================================================
   Animation Frame Loop
   ========================================================================== */

/**
 * Render all layout elements to the canvas context
 */
function drawCanvas() {
  // Clear canvas or overlay opacity for trail effect
  const bgDark = 'rgba(9, 10, 15, 1)';
  const bgDarkTrails = 'rgba(9, 10, 15, 0.15)';
  const bgLight = 'rgba(243, 244, 246, 1)';
  const bgLightTrails = 'rgba(243, 244, 246, 0.15)';

  if (trailsEnabled) {
    ctx.fillStyle = isDarkMode ? bgDarkTrails : bgLightTrails;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    ctx.fillStyle = isDarkMode ? bgDark : bgLight;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // Draw interactive mouse field indicator
  if (mouse.isActive) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 150, 0, Math.PI * 2);
    ctx.strokeStyle = isDarkMode ? 'rgba(168, 85, 247, 0.14)' : 'rgba(168, 85, 247, 0.18)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.stroke();
    ctx.restore();
  }

  // Draw each ball
  balls.forEach(ball => ball.draw(ctx, isDarkMode));
}

/**
 * Main game loop
 */
function animate() {
  const now = performance.now();
  const deltaTime = now - lastTime;
  lastTime = now;

  // FPS metric updates
  frameCount++;
  fpsTimer += deltaTime;
  if (fpsTimer >= 1000) {
    const calculatedFps = Math.round((frameCount * 1000) / fpsTimer);
    fpsCountEl.textContent = calculatedFps;
    frameCount = 0;
    fpsTimer = 0;
  }

  // Run updates if simulation is active
  if (running) {
    balls.forEach(ball => ball.update(canvas.width, canvas.height, gravityEnabled, speedFactor));
    resolveCollisions();
    handleMouseInteraction();
  }

  drawCanvas();
  requestAnimationFrame(animate);
}

/* ==========================================================================
   User Event Listeners
   ========================================================================== */

// 1. Controls configuration listeners
btnAdd.addEventListener('click', () => addBall());
btnRemove.addEventListener('click', () => removeBall());
btnRandomColors.addEventListener('click', randomizeColors);

// Pause / Resume toggle
btnPause.addEventListener('click', () => {
  running = !running;
  if (running) {
    txtPause.textContent = "Pause Simulation";
    iconPause.classList.remove('hidden');
    iconPlay.classList.add('hidden');
    // Reset delta clock to avoid speed jump after pause
    lastTime = performance.now();
  } else {
    txtPause.textContent = "Resume Simulation";
    iconPause.classList.add('hidden');
    iconPlay.classList.remove('hidden');
  }
});

// Settings checkboxes
toggleGravity.addEventListener('change', function() {
  gravityEnabled = this.checked;
});

toggleTrails.addEventListener('change', function() {
  trailsEnabled = this.checked;
});

toggleTheme.addEventListener('change', function() {
  isDarkMode = this.checked;
  if (isDarkMode) {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
  } else {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
  }
});

// Speed slider
sliderSpeed.addEventListener('input', function() {
  speedFactor = parseFloat(this.value);
  speedVal.textContent = speedFactor.toFixed(1) + 'x';
});

// 2. Mouse tracker listeners
canvas.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.isActive = true;
});

canvas.addEventListener('mouseleave', () => {
  mouse.isActive = false;
});

canvas.addEventListener('mouseenter', () => {
  mouse.isActive = true;
});

// 3. Touch support for mobile layouts
canvas.addEventListener('touchstart', (e) => {
  mouse.isActive = true;
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
}, { passive: true });

canvas.addEventListener('touchmove', (e) => {
  mouse.isActive = true;
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
}, { passive: true });

canvas.addEventListener('touchend', () => {
  mouse.isActive = false;
});

// Double click to spawn a ball at cursor position
canvas.addEventListener('dblclick', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  addBall(x, y);
});

// Double click control panel header to collapse/expand panel (Sleek interaction details)
document.querySelector('.panel-header').addEventListener('dblclick', (e) => {
  e.stopPropagation(); // prevent spawning a ball when double-clicking panel
  controlPanel.classList.toggle('collapsed');
});

/* ==========================================================================
   Initialization Execution
   ========================================================================== */

// Spawn initial batch of 25 balls
for (let i = 0; i < 25; i++) {
  addBall();
}

// Start simulation
requestAnimationFrame(animate);
