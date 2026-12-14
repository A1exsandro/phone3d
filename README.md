# Phone 3D — Scroll-Driven Product Page

> Study project: a product landing page where a 3D phone model rotates and moves as the user scrolls, built with React, WebGi and GSAP ScrollTrigger.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-4-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=black)
![WebGi](https://img.shields.io/badge/3D-WebGi%20%2F%20Three.js-000000?logo=threedotjs)

<p align="center">
  <img src="./public/phone3d.png" width="90%" alt="Landing page with the phone model">
</p>

---

## Features

- **Real-time 3D model** (`.glb`) rendered with the WebGi viewer, with tone mapping, gamma correction and progressive rendering.
- **Scroll-driven animation:** GSAP ScrollTrigger timelines move the camera position and target as each section enters the viewport, so the model turns and changes framing while the page scrolls.
- **Smooth navigation:** buttons scroll to the next section and back to the top.
- **Landing page sections** (hero, sound, display) in React components with plain CSS.

## Tech Stack

| Area | Technologies |
|---|---|
| UI | React 18, CSS |
| 3D | WebGi (built on Three.js) |
| Animation | GSAP, ScrollTrigger |
| Build | Vite |

## Running Locally

Requirements: Node.js 18 or newer. The WebGi packages are downloaded from the vendor's URL listed in `package.json`.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Project Structure

```text
public/
├── scene.glb, scene-black.glb   # 3D phone models
src/
├── App.jsx
├── components/
│   ├── WebgiViewer.jsx          # 3D viewer setup and scroll-driven camera
│   ├── Nav.jsx
│   ├── Jumbotron.jsx            # Hero section
│   ├── SoundSection.jsx
│   └── DisplaySection.jsx
└── lib/scroll-animations.js     # GSAP ScrollTrigger timelines
```

## Disclaimer

This is a non-commercial study project that reproduces the layout of Apple's iPhone 14 Pro page to practice 3D rendering and scroll animation. It is not affiliated with or endorsed by Apple Inc. Apple, iPhone and the related logos and product images are trademarks and property of Apple Inc.
