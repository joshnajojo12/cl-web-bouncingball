# Bouncing Balls Playground

An interactive, high-performance, and visually stunning 2D physics simulation sandbox built using HTML5 Canvas, CSS3, and Vanilla JavaScript. Inspired by the MDN bouncing balls demo, this playground adds rich custom interactions, glassmorphism UI elements, customizable themes, and robust elastic collision mathematics.

This project is created to demonstrate JavaScript Object-Oriented Programming (OOP) concepts, Canvas API manipulation, and real-time physical simulation mechanics.

---

## 🚀 Live Demo & Visuals

- Open `index.html` directly in any modern browser to begin playing!
- **Interactive Repulsion**: Hover the mouse cursor or touch the screen to push balls dynamically.
- **Shockwave Flash**: Notice the expanding glow rings (shockwaves) and brief highlight when balls hit each other.
- **Collapsible controls**: Double-click the header title ("BouncePlay") to collapse the control panel out of the way.

---

## ✨ Features

- **Full-Screen Responsive Canvas**: Automatically fits to any desktop or mobile browser viewport on resize.
- **Vibrant Neon Physics Particles**: Balls spawn with randomized sizes, colors, and velocities.
- **True 2D Elastic Collisions**: Calculates physical impulse equations using ball radius as mass, preserving kinetic momentum and resolving overlap coordinate clipping.
- **Interactive Cursor Repulsion**: Moving the mouse cursor or dragging your finger repels balls smoothly with falling-off force distance vectors.
- **Interactive Spawning**: Double-click anywhere on the canvas to spawn a new ball at that precise coordinate.
- **Dynamic Controls Panel**:
  - **Dynamic Ball Counter**: Real-time tracker for the active ball quantity.
  - **Real-Time FPS Counter**: High-performance tracker demonstrating smooth 60fps rendering.
  - **Add / Remove Controls**: Easily insert or subtract balls dynamically.
  - **Color Randomizer**: Change the color hue of all active balls instantly.
  - **Gravity Physics Toggle**: Simulates gravitational pull, letting balls fall, bounce with damping, roll, and settle on the canvas floor.
  - **Motion Trails Toggle**: Toggle trailing path visibility, creating a beautiful long-exposure light-painting aesthetic.
  - **Dark / Light Theme Toggler**: Smoothly switches between a glowing dark neon layout and a bright pastel/candy-colored interface.
  - **Speed Multiplier Slider**: Scale the velocity coefficients from slow-motion (0.1x) to fast-forward speed (3.0x).

---

## 📂 Project Structure

```
cl-web-bouncingballs/
├── index.html       # Structural layout and control panel elements
├── style.css        # Glassmorphic themes, responsive layout rules, and variables
├── script.js        # Ball class, 2D physics engines, and event listener registers
├── LICENSE          # MIT Open Source License
└── README.md        # Documentation and walkthrough guide
```

---

## 🧠 JavaScript Concepts Utilized

This project serves as a showcase of vanilla JavaScript capabilities:

1. **Object-Oriented Programming (OOP)**:
   - Encapsulation of state and behaviors within an ES6 `Ball` class.
   - Methods like `draw()` and `update()` handling individual instance configurations.
2. **Canvas API**:
   - Advanced context transformations (`ctx.save()`, `ctx.restore()`).
   - Radial drawings (`ctx.arc()`), glowing neon shadows (`ctx.shadowBlur`), and alpha blending (`ctx.globalAlpha`).
3. **Advanced Mathematics & Physics**:
   - Trigonometric movement calculations (`Math.cos()`, `Math.sin()`, `Math.atan2()`).
   - Distance computation vectors (`Math.hypot()`).
   - 2D Momentum conservation: splitting vector properties onto colliding normal/tangential coordinate systems.
4. **DOM Manipulation & Event Bindings**:
   - Registering mouse tracking events (`mousemove`, `mouseleave`, `mouseenter`).
   - Touch interfaces (`touchstart`, `touchmove`, `touchend`).
   - Form controls inputs (`change` for checkboxes, `input` for ranges).
5. **High-Performance Loop Rendering**:
   - Leveraging `requestAnimationFrame()` for sync-rate frame updates.
   - Real-time delta timing calculations to record FPS rates.

---

## 🛠️ How to Run

1. Clone or download this repository:
   ```bash
   git clone https://github.com/joshnajojo12/cl-web-bouncingballs.git
   ```
2. Navigate to the project folder:
   ```bash
   cd cl-web-bouncingballs
   ```
3. Open `index.html` directly in your browser:
   - On Windows: double-click `index.html` or open in terminal:
     ```bash
     start index.html
     ```
   - Alternatively, serve it locally with standard development servers:
     ```bash
     npx live-server
     ```

---

## ⚖️ License

This project is licensed under the [MIT License](LICENSE) - see the LICENSE file for details.

---

## ✍️ Author

Created by **joshnajojo12** as part of the μLearn Web Development activities under the hashtag `#cl-web-bouncingballs`.
