const sharp = require("sharp");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="64" viewBox="0 0 220 64">
  <rect x="1" y="1" width="218" height="62" rx="31" fill="#102a2f" fill-opacity="0.84" stroke="#a8d8c8" stroke-opacity="0.7"/>
  <path d="M31 42c-3-15 7-25 23-25-3 13-9 22-23 25Z" fill="none" stroke="#a8d8c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M31 42c8-7 14-12 22-17" fill="none" stroke="#a8d8c8" stroke-width="2" stroke-linecap="round"/>
  <text x="69" y="40" font-family="Arial, sans-serif" font-size="25" font-weight="700" fill="#ffffff">air-bo</text>
</svg>`;

sharp(Buffer.from(svg)).png().toFile("output/pilot-video-ready/airbo-watermark.png").then(() => {
  console.log("watermark ready");
});
