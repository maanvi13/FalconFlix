/* eslint-disable */
const fs = require("fs");
const path = require("path");
const https = require("https");

const IMAGES_DIR = path.join(__dirname, "public", "assets", "images");
const VIDEOS_DIR = path.join(__dirname, "public", "assets", "videos");

// Create directories if they do not exist
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}
if (!fs.existsSync(VIDEOS_DIR)) {
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });
}

// Function to generate a cinematic SVG image
function generateSVG(type, title, subtitle, iconType) {
  let iconSvg = "";
  
  // Custom icons based on section type
  switch(iconType) {
    case "movie":
      iconSvg = `<rect x="60" y="60" width="80" height="80" rx="10" stroke="#e50914" stroke-width="6" fill="none" opacity="0.8"/>
                 <polygon points="90,85 90,115 120,100" fill="#e50914" />`;
      break;
    case "cap":
      iconSvg = `<polygon points="100,55 155,80 100,105 45,80" fill="none" stroke="#e50914" stroke-width="6" />
                 <path d="M70,91 L70,130 C70,140 130,140 130,130 L130,91" fill="none" stroke="#e50914" stroke-width="6" />
                 <path d="M150,81 L150,120 L155,120" fill="none" stroke="#e50914" stroke-width="4" />`;
      break;
    case "code":
      iconSvg = `<path d="M75,80 L55,100 L75,120 M125,80 L145,100 L125,120 M110,70 L90,130" fill="none" stroke="#e50914" stroke-width="8" stroke-linecap="round" />`;
      break;
    case "camera":
      iconSvg = `<rect x="55" y="70" width="65" height="60" rx="8" stroke="#e50914" stroke-width="6" fill="none" />
                 <circle cx="87" cy="100" r="16" stroke="#e50914" stroke-width="5" fill="none" />
                 <polygon points="120,85 145,70 145,130 120,115" fill="#e50914" />`;
      break;
    case "heart":
      iconSvg = `<path d="M100,70 C100,70 90,50 70,50 C50,50 40,70 40,90 C40,120 100,150 100,150 C100,150 160,120 160,90 C160,70 150,50 130,50 C110,50 100,70 100,70 Z" fill="none" stroke="#e50914" stroke-width="6" stroke-linejoin="round" />`;
      break;
    case "profile":
      iconSvg = `<circle cx="100" cy="80" r="30" stroke="#e50914" stroke-width="6" fill="none" />
                 <path d="M50,150 C50,120 70,120 100,120 C130,120 150,120 150,150" fill="none" stroke="#e50914" stroke-width="6" stroke-linecap="round" />`;
      break;
    default:
      iconSvg = `<circle cx="100" cy="100" r="40" stroke="#e50914" stroke-width="6" fill="none" stroke-dasharray="15 5" />`;
  }

  // Beautiful modern SVG design with radial dark-red/black gradients
  return `<svg width="800" height="450" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bg-grad" cx="50%" cy="50%" r="70%">
        <stop offset="0%" stop-color="#2a0507" />
        <stop offset="60%" stop-color="#080808" />
        <stop offset="100%" stop-color="#020202" />
      </radialGradient>
      <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ff2a35" />
        <stop offset="100%" stop-color="#800408" />
      </linearGradient>
      <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    <!-- Background Card -->
    <rect width="100%" height="100%" fill="url(#bg-grad)" />
    
    <!-- Geometric Overlay lines -->
    <path d="M 0,0 L 800,450 M 800,0 L 0,450" stroke="rgba(229, 9, 20, 0.03)" stroke-width="2" />
    <circle cx="400" cy="225" r="200" stroke="rgba(229, 9, 20, 0.02)" stroke-width="1" fill="none" />
    <circle cx="400" cy="225" r="120" stroke="rgba(229, 9, 20, 0.04)" stroke-width="1" stroke-dasharray="10 5" fill="none" />

    <!-- Central Icon Container -->
    <g transform="translate(300, 70) scale(1.0)" filter="url(#neon-glow)">
      ${iconSvg}
    </g>

    <!-- Typography -->
    <text x="400" y="330" font-family="'Outfit', sans-serif" font-weight="900" font-size="30" fill="#ffffff" letter-spacing="4" text-anchor="middle" text-transform="uppercase">
      ${title}
    </text>
    <text x="400" y="370" font-family="'Inter', sans-serif" font-weight="500" font-size="16" fill="#a3a3a3" letter-spacing="2" text-anchor="middle">
      ${subtitle}
    </text>

    <!-- Glowing top border highlight -->
    <line x1="100" y1="0" x2="700" y2="0" stroke="url(#glow-grad)" stroke-width="4" filter="url(#neon-glow)" opacity="0.6"/>
  </svg>`;
}

// Data of images to generate
const imagesToGenerate = [
  // Hero and general
  { name: "hero-bg.svg", type: "banner", title: "FALCONFLIX", subtitle: "THE FINAL SEASON", icon: "movie" },
  { name: "trailer-bg.svg", type: "banner", title: "THE OFFICIAL TRAILER", subtitle: "Streaming the memories of our super seniors", icon: "camera" },

  // Episodes
  { name: "ep1.svg", type: "episode", title: "EP 01: THE BEGINNING", subtitle: "Confusion, new friendships, and CS labs", icon: "movie" },
  { name: "ep2.svg", type: "episode", title: "EP 02: CLASSROOM CHAOS", subtitle: "Surviving viva tests and proxy attendances", icon: "code" },
  { name: "ep3.svg", type: "episode", title: "EP 03: THE PROMO SHOOT", subtitle: "Farewell video shoot & behind-the-lens laughter", icon: "camera" },
  { name: "ep4.svg", type: "episode", title: "EP 04: UNFORGETTABLE MEMORIES", subtitle: "Road trips, coffee debates & college fests", icon: "heart" },
  { name: "ep5.svg", type: "episode", title: "EP 05: BEHIND THE SCENES", subtitle: "Bloopers, compilation bugs, and late reviews", icon: "code" },
  { name: "ep6.svg", type: "episode", title: "EP 06: THE FINAL GOODBYE", subtitle: "The graduation caps fly & the season closes", icon: "cap" },

  // Cast
  { name: "cast1.svg", type: "cast", title: "AARAV SHARMA", subtitle: "MAIN CHARACTER ENERGY", icon: "profile" },
  { name: "cast2.svg", type: "cast", title: "NEHA PATEL", subtitle: "CHAOS COORDINATOR", icon: "profile" },
  { name: "cast3.svg", type: "cast", title: "VIKRAM MALHOTRA", subtitle: "LAST BENCH LEGEND", icon: "profile" },
  { name: "cast4.svg", type: "cast", title: "ROHAN DAS", subtitle: "ASSIGNMENT SURVIVOR", icon: "profile" },
  { name: "cast5.svg", type: "cast", title: "KRITI SEN", subtitle: "DEBUGGING SPECIALIST", icon: "profile" },
  { name: "cast6.svg", type: "cast", title: "KABIR SINGH", subtitle: "COFFEE POWERED CODER", icon: "profile" },

  // Memories
  { name: "mem1.svg", type: "memory", title: "CODE MARATHONS", subtitle: "4:00 AM compiler success logs", icon: "code" },
  { name: "mem2.svg", type: "memory", title: "TEA STALL DEBATES", subtitle: "Cutting chai & late afternoon talks", icon: "heart" },
  { name: "mem3.svg", type: "memory", title: "MASS BUNKS", subtitle: "Sneaking out of the lecture room", icon: "movie" },
  { name: "mem4.svg", type: "memory", title: "COLLEGE FESTS", subtitle: "Lifting the CS department trophy", icon: "cap" },
  { name: "mem5.svg", type: "memory", title: "THE FINAL EXAM", subtitle: "Stepping out of the exam gates", icon: "heart" },

  // Gallery
  { name: "gal1.svg", type: "gallery", title: "BOARD DOODLES", subtitle: "Scribbling secret lab codes", icon: "code" },
  { name: "gal2.svg", type: "gallery", title: "VIVA SLEEPLESSNESS", subtitle: "Cramming folders before sunrise", icon: "code" },
  { name: "gal3.svg", type: "gallery", title: "CAFETERIA GOSSIP", subtitle: "The signature lunch table meetup", icon: "heart" },
  { name: "gal4.svg", type: "gallery", title: "TRACK & FIELD TRIUMPHS", subtitle: "Winning medals at the athletic meet", icon: "cap" },
  { name: "gal5.svg", type: "gallery", title: "T-SHIRT MESSAGES", subtitle: "Scribbling marker notes on shirts", icon: "heart" },
  { name: "gal6.svg", type: "gallery", title: "HOSTEL CODING PARTIES", subtitle: "Stacking pizza boxes and resolving merges", icon: "code" },
  { name: "gal7.svg", type: "gallery", title: "LIBRARY REBELS", subtitle: "Shouting questions in study cubicles", icon: "movie" },
  { name: "gal8.svg", type: "gallery", title: "DESK DRAWINGS", subtitle: "Carving funny caricatures on benches", icon: "camera" },
  { name: "gal9.svg", type: "gallery", title: "RAINY CORRIDORS", subtitle: "Watching thunderstorms between slots", icon: "heart" },
];

console.log("Generating cinematic SVG image assets...");
imagesToGenerate.forEach((img) => {
  const filePath = path.join(IMAGES_DIR, img.name);
  const svgContent = generateSVG(img.type, img.title, img.subtitle, img.icon);
  fs.writeFileSync(filePath, svgContent);
});
console.log(`Successfully generated ${imagesToGenerate.length} SVG assets in public/assets/images!`);

// Video clip download URL
const VIDEO_URL = "https://raw.githubusercontent.com/cseitz/sample-files/main/assets/video/mp4/bbb_short.mp4";

console.log("Downloading sample video clip from GitHub...");
const fileStream = fs.createWriteStream(path.join(VIDEOS_DIR, "teaser.mp4"));

https.get(VIDEO_URL, (response) => {
  response.pipe(fileStream);
  fileStream.on("finish", () => {
    fileStream.close();
    console.log("Download completed: teaser.mp4 saved successfully!");
    
    // Copy the same clip to all video paths
    const videoFiles = ["trailer.mp4", "ep1.mp4", "ep2.mp4", "ep3.mp4", "ep4.mp4", "ep5.mp4", "ep6.mp4"];
    videoFiles.forEach((file) => {
      fs.copyFileSync(
        path.join(VIDEOS_DIR, "teaser.mp4"),
        path.join(VIDEOS_DIR, file)
      );
    });
    console.log(`Copied video clip to all paths: ${videoFiles.join(", ")}`);
    console.log("All mock assets successfully set up!");
  });
}).on("error", (err) => {
  fs.unlinkSync(path.join(VIDEOS_DIR, "teaser.mp4"));
  console.error("Failed to download video: ", err.message);
});
