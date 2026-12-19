const PROJECTS = {
  mahakumbh: {
    title: "MahaKumbh 2025",
    meta: "01  ·  DOCUMENTARY & CINEMATOGRAPHY  ·  2.39:1 ANAMORPHIC",
    desc: "Atmospheric visual study shot in native 2.39:1 scope at MahaKumbh 2025 — denoised and graded for deep night blacks, illuminated temple geometry, glowing neon sacred motifs, and river-horizon light.",
    images: [
      "assets/stills/mahakumbh_temple.jpg",
      "assets/stills/mahakumbh_arch.jpg",
      "assets/stills/mahakumbh_river.jpg",
      "assets/stills/mahakumbh_damru.jpg",
      "assets/stills/mahakumbh_gate.jpg"
    ]
  },
  bugatti: {
    title: "Bugatti Teaser",
    meta: "02  ·  AUTOMOTIVE  ·  DIRECTION, EDIT & GRADE  ·  9:16",
    desc: "Fast-cut moody automotive teaser edited with restrained dark contrast, golden-hour lens flare, aggressive front #16 framing, a crimson rear-taillight tracking shot, and an aerial curving pine-road reveal.",
    images: [
      "assets/stills/bugatti_rear_wide.jpg",
      "assets/stills/bugatti_flare.jpg",
      "assets/stills/bugatti_front.jpg",
      "assets/stills/bugatti_road.jpg"
    ]
  },
  colony: {
    title: "Orbital Outpost",
    meta: "03  ·  3D ENVIRONMENT  ·  MODELING, TEXTURING & LIGHTING",
    desc: "Photorealistic hard-surface sci-fi colony series built across interior command decks, yellow industrial bridges, Mars outpost vistas, and starry orbital communications arrays.",
    images: [
      "assets/stills/envi_bridge.jpg",
      "assets/stills/envi_deck.jpg",
      "assets/stills/envi_outpost.jpg",
      "assets/stills/envi_dish.jpg"
    ]
  },
  bcs: {
    title: "Bhopal Creator Summit 25",
    meta: "04  ·  EVENT FILM  ·  VFX ARTIST & REEL EDIT",
    desc: "High-energy aftermovie and live VFX showcase crafted for Bhopal Creator Summit 25, blending moody concert lighting with custom neon edge-detection passes and glitch transitions.",
    images: [
      "assets/stills/bcs_stage.jpg",
      "assets/stills/bcs_neon.jpg"
    ]
  },
  bgpaint: {
    title: "Midnight Workshop — Matte Paint",
    meta: "05  ·  CONCEPT ART  ·  3840 × 1606  ·  2.39:1",
    desc: "Original 4K cinemascope background painting exploring warm practical fairy-light depth against deep nocturnal shadows.",
    images: ["assets/stills/bg_paint.jpg"]
  },
  breakdown: {
    title: "The Sweet Escape — Breakdown",
    meta: "06  ·  VFX PIPELINE  ·  MAYA & NUKE COMPOSITING",
    desc: "Behind-the-scenes production reel spanning Maya clay environments, wireframe topology, animation graph editors, and final Nuke node-graph compositing.",
    images: [
      "assets/stills/vfx_nuke.jpg",
      "assets/stills/vfx_maya.jpg"
    ]
  },
  sweetescape: {
    title: "A Sweet Escape",
    meta: "07  ·  3D ANIMATED SHORT  ·  ENVIRONMENT, RENDER & COMP",
    desc: "Full-length student production film built with a collaborative team — contributing environment modeling, rendering, and post-production compositing across a sprawling fantasy world.",
    images: [
      "assets/stills/sweet_escape_world.jpg",
      "assets/stills/sweet_escape_chase.jpg"
    ]
  },
  leicareel: {
    title: "Space Odyssey — Leica Reel",
    meta: "08  ·  ANIMATIC  ·  STORYBOARD & PRE-VISUALIZATION",
    desc: "Sci-fi leica reel combining expressive 2D storyboarding with 3D orbital camera staging to lock pacing, framing, and tension before full production.",
    images: ["assets/stills/leica_space.jpg"]
  },
  stopmotion: {
    title: "Race — Stop Motion",
    meta: "09  ·  CLAYMATION  ·  CAREER DESIGN SCHOOL",
    desc: "Hand-sculpted claymation short film produced from scratch — designing physical miniatures, armatures, tabletop lighting rigs, and frame-by-frame animation.",
    images: [
      "assets/stills/stopmotion_race.jpg",
      "assets/stills/stopmotion_bts.jpg"
    ]
  },
  lighting: {
    title: "Study in Warm Light",
    meta: "10  ·  3D LOOK DEV  ·  LIGHTING & SHADING",
    desc: "Intimate interior lighting study testing warm practical tungsten lamps against soft ambient fill to evoke a quiet cinematic mood.",
    images: [
      "assets/stills/lighting_desk.jpg",
      "assets/stills/lighting_a0.jpg",
      "assets/stills/lighting_a2.jpg"
    ]
  },
  shivvfx: {
    title: "My Vision, My Lens — VFX",
    meta: "11  ·  LIVE-ACTION VFX  ·  COMPOSITE & CLEAN PLATE",
    desc: "Promotional visual effects reel shot high above Bhopal — turning a clean landscape plate into a seamless jump-in entrance and graphic reveal.",
    images: ["assets/stills/shiv_vfx.jpg"]
  },
  sketches: {
    title: "Character & Anatomy Studies",
    meta: "12  ·  PRE-PRODUCTION  ·  GRAPHITE, INK & COLOR",
    desc: "Traditional life-drawing and character design studies grounding digital 3D and filmmaking work in strong silhouette, gesture, and value control.",
    images: [
      "assets/stills/char_warrior.jpg",
      "assets/stills/char_dwarf.jpg",
      "assets/stills/char_ranger.jpg",
      "assets/stills/char_sheet.jpg",
      "assets/stills/sketch_hands.jpg",
      "assets/stills/sketch_feet.jpg"
    ]
  },
  hundredhrs: {
    title: "Speed Thrills, But Kills",
    meta: "13  ·  3D SHORT  ·  100 HOURS NATIONAL COMPETITION",
    desc: "Directed and led production for MAAC's 100 Hours national animation challenge — a fast-turnaround 3D public-safety short from concept to final render.",
    images: ["assets/stills/hundred_hrs.jpg"]
  },
  glanza: {
    title: "Toyota Glanza — Delivery Film",
    meta: "14  ·  COMMERCIAL  ·  AUTOMOTIVE CLIENT REEL  ·  9:16",
    desc: "Clean, emotional car-delivery reel capturing the drape reveal, family moment, and crisp macro exterior details for Param Toyota Bhopal.",
    images: [
      "assets/stills/glanza_reveal.jpg",
      "assets/stills/glanza_delivery.jpg",
      "assets/stills/glanza_detail.jpg"
    ]
  },
  bts: {
    title: "On Set & Studio BTS",
    meta: "15  ·  PRODUCTION  ·  STUDIO, CAMERA & GREEN SCREEN",
    desc: "Behind-the-scenes captures across studio desk shoots, green-screen VFX setups, camera rigs, and collaborative team production.",
    images: [
      "assets/stills/studio_desk.jpg",
      "assets/stills/pushpa_bts.jpg",
      "assets/stills/stopmotion_bts.jpg"
    ]
  },
  astronaut: {
    title: "Astronaut With Alien",
    meta: "16  ·  2D MOTION GRAPHICS  ·  1920 × 1080 LOOP",
    desc: "Playful cosmic 2D motion-graphics loop exploring portal lighting, character timing, and clean vector composition.",
    images: ["assets/stills/astronaut_gif.jpg"]
  }
};

// Sticky Header
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// Mobile nav
const navToggle = document.getElementById("navToggle");
const siteNav = document.querySelector(".site-nav");
navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
siteNav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => siteNav.classList.remove("open"));
});

// Showreel Custom Controls
const video = document.getElementById("showreelVideo");
const frame = document.getElementById("reelFrame");
const playBtn = document.getElementById("reelPlayBtn");
const ctrlToggle = document.getElementById("ctrlToggle");
const ctrlMute = document.getElementById("ctrlMute");
const ctrlFull = document.getElementById("ctrlFull");
const progressTrack = document.getElementById("progressTrack");
const progressFill = document.getElementById("progressFill");
const ctrlTime = document.getElementById("ctrlTime");

function fmt(sec) {
  if (!Number.isFinite(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function togglePlay() {
  if (video.paused || video.ended) {
    video.play();
  } else {
    video.pause();
  }
}

playBtn.addEventListener("click", togglePlay);
ctrlToggle.addEventListener("click", togglePlay);
video.addEventListener("click", togglePlay);

video.addEventListener("play", () => {
  playBtn.classList.add("hidden");
  frame.classList.add("playing");
  frame.classList.remove("paused");
  ctrlToggle.textContent = "PAUSE";
});

video.addEventListener("pause", () => {
  frame.classList.add("paused");
  ctrlToggle.textContent = "PLAY";
  if (video.currentTime < 0.2) playBtn.classList.remove("hidden");
});

video.addEventListener("ended", () => {
  playBtn.classList.remove("hidden");
  frame.classList.remove("playing");
  ctrlToggle.textContent = "REPLAY";
});

video.addEventListener("timeupdate", () => {
  const pct = video.duration ? (video.currentTime / video.duration) * 100 : 0;
  progressFill.style.width = `${pct}%`;
  ctrlTime.textContent = `${fmt(video.currentTime)} / ${fmt(video.duration || 45)}`;
});

progressTrack.addEventListener("click", (e) => {
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  if (video.duration) video.currentTime = ratio * video.duration;
});

ctrlMute.addEventListener("click", () => {
  video.muted = !video.muted;
  ctrlMute.textContent = video.muted ? "UNMUTE" : "MUTE";
});

ctrlFull.addEventListener("click", () => {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else if (frame.requestFullscreen) {
    frame.requestFullscreen();
  } else if (video.webkitEnterFullscreen) {
    video.webkitEnterFullscreen();
  }
});

// Category Filters
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    cards.forEach(c => {
      const show = filter === "all" || c.dataset.cat === filter;
      c.classList.toggle("hidden", !show);
    });
  });
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbMeta = document.getElementById("lbMeta");
const lbTitle = document.getElementById("lbTitle");
const lbDesc = document.getElementById("lbDesc");
const lbCounter = document.getElementById("lbCounter");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
const lbClose = document.getElementById("lbClose");

let currentProject = null;
let currentIndex = 0;

function renderLb() {
  if (!currentProject) return;
  const imgs = currentProject.images;
  lbImg.src = imgs[currentIndex];
  lbImg.alt = currentProject.title;
  lbMeta.textContent = currentProject.meta;
  lbTitle.textContent = currentProject.title;
  lbDesc.textContent = currentProject.desc;
  lbCounter.textContent = `${currentIndex + 1} / ${imgs.length}`;
  lbPrev.style.display = imgs.length > 1 ? "block" : "none";
  lbNext.style.display = imgs.length > 1 ? "block" : "none";
}

cards.forEach(c => {
  c.addEventListener("click", () => {
    const data = PROJECTS[c.dataset.project];
    if (!data) return;
    currentProject = data;
    currentIndex = 0;
    renderLb();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeLb() {
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

lbClose.addEventListener("click", closeLb);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
lbPrev.addEventListener("click", () => {
  if (!currentProject) return;
  currentIndex = (currentIndex - 1 + currentProject.images.length) % currentProject.images.length;
  renderLb();
});
lbNext.addEventListener("click", () => {
  if (!currentProject) return;
  currentIndex = (currentIndex + 1) % currentProject.images.length;
  renderLb();
});

window.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") lbPrev.click();
  if (e.key === "ArrowRight") lbNext.click();
});

// Copy email
const copyBtn = document.getElementById("copyEmail");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
  } catch {
    copyBtn.textContent = email;
  }
});
