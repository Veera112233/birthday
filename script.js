/* ================================================================
   BIRTHDAY WEBSITE — script.js  (v3 — Enhanced)
   Jahnavi Yarramsetti  |  Made with 🩶 by Veera
================================================================ */
"use strict";

/* ── CONFIG ── */
const SECRET_KEY  = "8125735773";
const DOB         = new Date(2005, 4, 28, 0, 0, 0); // May 28, 2005

/* ── DOM ── */
const unlockPage     = document.getElementById("unlockPage");
const mainPage       = document.getElementById("mainPage");
const keyInput       = document.getElementById("keyInput");
const unlockBtn      = document.getElementById("unlockBtn");
const unlockError    = document.getElementById("unlockError");
const inputWrap      = document.getElementById("inputWrap");
const eyeBtn         = document.getElementById("eyeBtn");
const eyeOpen        = document.getElementById("eyeOpen");
const eyeClosed      = document.getElementById("eyeClosed");
const terminalBody   = document.getElementById("terminalBody");
const termCursor     = document.getElementById("termCursor");
const videoModal     = document.getElementById("videoModal");
const specialOverlay = document.getElementById("specialOverlay");
const spcNum         = document.getElementById("spcNum");
const spcRing        = document.getElementById("spcRing");
const spcCountdown   = document.getElementById("spcCountdown");
const backBtn        = document.getElementById("backBtn");
const downloadBtn    = document.getElementById("downloadBtn");
const vmPlayBtn      = document.getElementById("vmPlayBtn");
const birthdayVideo  = document.getElementById("birthdayVideo");
const bgMusic        = document.getElementById("bgMusic");
const musicBtn       = document.getElementById("musicBtn");
const musicIcon      = document.getElementById("musicIcon");
const starsCanvas    = document.getElementById("starsCanvas");
const sparkCanvas    = document.getElementById("sparkCanvas");
const sparkleCanvas  = document.getElementById("sparkleBlastCanvas");
const floatingEmojis = document.getElementById("floatingEmojis");
const heartCanvas    = document.getElementById("heartCanvas");
const daysAliveEl    = document.getElementById("daysAlive");
const vmPlaceholder  = document.getElementById("vmPlaceholder");
const floatVideoWrap = document.getElementById("floatVideoWrap");
const floatVideoBtn  = document.getElementById("floatVideoBtn");
const confettiCanvas = document.getElementById("confettiCanvas");
const vmParticleCanvas = document.getElementById("vmParticleCanvas");
const vmHearts       = document.getElementById("vmHearts");
const bdayCount      = document.getElementById("bdayCount");

/* ================================================================
   EYE TOGGLE
================================================================ */
let eyeVisible = false;
eyeBtn.addEventListener("click", () => {
  eyeVisible = !eyeVisible;
  keyInput.type = eyeVisible ? "text" : "password";
  eyeOpen.style.display   = eyeVisible ? "none"  : "block";
  eyeClosed.style.display = eyeVisible ? "block" : "none";
  keyInput.focus();
});

/* ================================================================
   MUSIC CONTROL
================================================================ */
let musicPlaying = false;
let musicStarted = false;

function startMusic() {
  bgMusic.volume = 0.42;
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicIcon.textContent = "🔊";
  }).catch(() => {});
  musicStarted = true;
}
function pauseMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    musicIcon.textContent = "🔇";
  }
}
function resumeMusic() {
  if (musicStarted && !musicPlaying) {
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicIcon.textContent = "🔊";
    }).catch(() => {});
  }
}
musicBtn.addEventListener("click", () => {
  if (!musicStarted) { startMusic(); return; }
  musicPlaying ? pauseMusic() : resumeMusic();
});

/* ================================================================
   SPARK CURSOR CANVAS
================================================================ */
const sparkCtx = sparkCanvas.getContext("2d");
let sparks = [];
let mouse  = { x: -300, y: -300 };

function resizeSpark() {
  sparkCanvas.width  = window.innerWidth;
  sparkCanvas.height = window.innerHeight;
}
resizeSpark();
window.addEventListener("resize", resizeSpark);

document.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  for (let i = 0; i < 5; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;
    const hues  = [320, 280, 195, 45, 0]; // pink, purple, blue, gold, red
    sparks.push({
      x: e.clientX, y: e.clientY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      life: 1,
      decay: .03 + Math.random() * .04,
      r: Math.random() * 3.5 + 1,
      hue: hues[Math.floor(Math.random() * hues.length)] + Math.random() * 30,
      gravity: .12
    });
  }
});

function animateSparks() {
  sparkCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
  // Cursor dot
  const grad = sparkCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 14);
  grad.addColorStop(0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.4, "rgba(255,110,180,0.6)");
  grad.addColorStop(1, "rgba(177,79,255,0)");
  sparkCtx.beginPath();
  sparkCtx.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2);
  sparkCtx.fillStyle = "rgba(255,255,255,0.95)";
  sparkCtx.shadowBlur = 20;
  sparkCtx.shadowColor = "#ff2d78";
  sparkCtx.fill();
  sparkCtx.shadowBlur = 0;

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x  += s.vx;
    s.y  += s.vy;
    s.vy += s.gravity;
    s.vx *= 0.96;
    s.life -= s.decay;
    if (s.life <= 0) { sparks.splice(i, 1); continue; }
    sparkCtx.save();
    sparkCtx.translate(s.x, s.y);
    sparkCtx.rotate(Math.atan2(s.vy, s.vx));
    const len = s.r * 3;
    const grd = sparkCtx.createLinearGradient(-len, 0, len, 0);
    grd.addColorStop(0, `hsla(${s.hue},100%,70%,0)`);
    grd.addColorStop(0.5, `hsla(${s.hue},100%,80%,${s.life})`);
    grd.addColorStop(1, `hsla(${s.hue},100%,70%,0)`);
    sparkCtx.fillStyle = grd;
    sparkCtx.beginPath();
    sparkCtx.ellipse(0, 0, len, s.r * .5, 0, 0, Math.PI * 2);
    sparkCtx.fill();
    sparkCtx.restore();
    sparkCtx.beginPath();
    sparkCtx.arc(s.x, s.y, s.r * .6, 0, Math.PI * 2);
    sparkCtx.fillStyle = `hsla(${s.hue},100%,85%,${s.life * .8})`;
    sparkCtx.fill();
  }
  requestAnimationFrame(animateSparks);
}
animateSparks();

/* ================================================================
   SPARKLE BLAST CANVAS (unlock page ambient explosions)
================================================================ */
const sbCtx = sparkleCanvas.getContext("2d");
let sbParts = [];

function resizeSB() {
  sparkleCanvas.width  = window.innerWidth;
  sparkleCanvas.height = window.innerHeight;
}
resizeSB();
window.addEventListener("resize", resizeSB);

function spawnSparkleBlast(cx, cy) {
  const hues = [320, 280, 195, 45, 120];
  const count = 40 + Math.floor(Math.random() * 30);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 1.5;
    sbParts.push({
      x: cx, y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      life: 1,
      decay: .015 + Math.random() * .025,
      r: 1.5 + Math.random() * 3,
      hue: hues[Math.floor(Math.random() * hues.length)] + Math.random() * 25,
      gravity: .06,
      type: Math.random() > .5 ? 'circle' : 'star'
    });
  }
}

function drawStar(ctx, x, y, r, hue, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Date.now() * 0.002);
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const ia = a + Math.PI / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(ia) * (r * .45), Math.sin(ia) * (r * .45));
  }
  ctx.closePath();
  ctx.fillStyle = `hsla(${hue},100%,80%,${alpha})`;
  ctx.fill();
  ctx.restore();
}

function animateSB() {
  sbCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
  for (let i = sbParts.length - 1; i >= 0; i--) {
    const p = sbParts[i];
    p.x  += p.vx;
    p.y  += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.97;
    p.life -= p.decay;
    if (p.life <= 0) { sbParts.splice(i, 1); continue; }
    const a = p.life * p.life;
    if (p.type === 'star') {
      drawStar(sbCtx, p.x, p.y, p.r, p.hue, a);
    } else {
      sbCtx.shadowBlur = 8;
      sbCtx.shadowColor = `hsl(${p.hue},100%,70%)`;
      sbCtx.beginPath();
      sbCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      sbCtx.fillStyle = `hsla(${p.hue},100%,78%,${a})`;
      sbCtx.fill();
      sbCtx.shadowBlur = 0;
    }
  }
  requestAnimationFrame(animateSB);
}
animateSB();

// Auto sparkle blasts on unlock page
function autoBlast() {
  if (!unlockPage.classList.contains("active")) return;
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  spawnSparkleBlast(x, y);
  setTimeout(autoBlast, 700 + Math.random() * 900);
}
setTimeout(autoBlast, 600);

/* ================================================================
   BACKGROUND STARS
================================================================ */
const starsCtx = starsCanvas.getContext("2d");
let stars = [];

function resizeStars() {
  starsCanvas.width  = window.innerWidth;
  starsCanvas.height = window.innerHeight;
}
function initStars(n = 280) {
  stars = [];
  for (let i = 0; i < n; i++) {
    const hues = [0, 200, 300, 45]; // white, blue, pink, gold
    stars.push({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      r: Math.random() * 1.8 + .3,
      a: Math.random(),
      spd: .003 + Math.random() * .008,
      dir: Math.random() > .5 ? 1 : -1,
      hue: Math.random() > .7 ? hues[Math.floor(Math.random() * hues.length)] : -1
    });
  }
}
function drawStars() {
  starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  for (const s of stars) {
    s.a += s.spd * s.dir;
    if (s.a > 1) { s.a = 1; s.dir = -1; }
    if (s.a < .06) { s.a = .06; s.dir = 1; }
    starsCtx.beginPath();
    starsCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    if (s.hue >= 0) {
      starsCtx.fillStyle = `hsla(${s.hue},100%,80%,${s.a})`;
      if (s.r > 1.2) {
        starsCtx.shadowBlur = 6;
        starsCtx.shadowColor = `hsl(${s.hue},100%,70%)`;
      }
    } else {
      starsCtx.fillStyle = `rgba(255,255,255,${s.a})`;
    }
    starsCtx.fill();
    starsCtx.shadowBlur = 0;
  }
  requestAnimationFrame(drawStars);
}
resizeStars(); initStars(); drawStars();
window.addEventListener("resize", () => { resizeStars(); initStars(); });

/* ================================================================
   SHOOTING STARS (unlock page)
================================================================ */
function createShootingStar() {
  if (!document.getElementById("shootingStars")) return;
  const container = document.getElementById("shootingStars");
  const el = document.createElement("div");
  el.className = "shooting-star";
  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight * .5;
  const angle  = 30 + Math.random() * 30; // degrees
  const length = 80 + Math.random() * 120;
  el.style.cssText = `
    left:${startX}px; top:${startY}px;
    width:${length}px; height:2px;
    background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,1),rgba(255,255,255,0));
    border-radius:2px;
    transform:rotate(${angle}deg);
    box-shadow:none;
    animation:shootAnim ${0.6 + Math.random() * 0.8}s ease-out forwards;
    position:absolute;
  `;
  const style = document.createElement("style");
  const animName = "shootAnim_" + Date.now();
  style.textContent = `
    @keyframes ${animName} {
      0%  { opacity:0; transform:rotate(${angle}deg) translateX(0); }
      20% { opacity:1; }
      100%{ opacity:0; transform:rotate(${angle}deg) translateX(${length * 2}px); }
    }
  `;
  document.head.appendChild(style);
  el.style.animation = `${animName} ${0.6 + Math.random() * 0.8}s ease-out forwards`;
  container.appendChild(el);
  setTimeout(() => { el.remove(); style.remove(); }, 1500);
}
setInterval(createShootingStar, 1200);

/* ================================================================
   RANDOM STAR FLASHES
================================================================ */
(function injectFlashStyle() {
  const s = document.createElement("style");
  s.textContent = `
    @keyframes flashDot {
      0%  { opacity:0; transform:scale(.4); }
      35% { opacity:1; transform:scale(2.8); }
      100%{ opacity:0; transform:scale(.4); }
    }
    .flash-dot {
      position:fixed;border-radius:50%;pointer-events:none;z-index:3;
      animation:flashDot .6s ease forwards;
    }
  `;
  document.head.appendChild(s);
})();

function flashStar() {
  const el   = document.createElement("div");
  el.className = "flash-dot";
  el.style.left = Math.random() * 98 + "vw";
  el.style.top  = Math.random() * 98 + "vh";
  const size    = 2 + Math.random() * 4;
  el.style.width  = size + "px";
  el.style.height = size + "px";
  const hues = [0, 300, 195, 45, 120, 270];
  const hue  = hues[Math.floor(Math.random() * hues.length)];
  el.style.background = `hsl(${hue},100%,85%)`;
  el.style.boxShadow  = `0 0 ${size*3}px ${size*1.5}px hsla(${hue},100%,70%,.8)`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 700);
}
setInterval(flashStar, 450);

/* ================================================================
   FLOATING EMOJIS
================================================================ */
const EMOJIS = ["✨","🩶","✨","🩶","💫","🌟","✨","💖","🎀","💝","🌸","🦋"];
function spawnEmoji() {
  const el = document.createElement("div");
  el.className = "float-emoji";
  el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  el.style.left      = Math.random() * 97 + "vw";
  el.style.bottom    = "-30px";
  el.style.fontSize  = (.9 + Math.random() * 1.6) + "rem";
  const dur = 8 + Math.random() * 9;
  el.style.animationDuration = dur + "s";
  floatingEmojis.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}
setInterval(spawnEmoji, 850);

/* ================================================================
   CONFETTI CANNON (main page entry)
================================================================ */
const confCtx = confettiCanvas.getContext("2d");
let confParts = [];
let confActive = false;

function resizeConf() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConf();
window.addEventListener("resize", resizeConf);

function launchConfetti() {
  confActive = true;
  const colors = ["#ff2d78","#b14fff","#00d4ff","#ffd700","#00ff9d","#ff6eb4","#ff6b6b","#80eaff"];
  for (let i = 0; i < 200; i++) {
    setTimeout(() => {
      confParts.push({
        x: Math.random() * confettiCanvas.width,
        y: -10,
        vx: (Math.random() - .5) * 5,
        vy: 2 + Math.random() * 5,
        r: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        rotSpd: (Math.random() - .5) * 8,
        life: 1,
        shape: Math.random() > .5 ? 'rect' : 'circle'
      });
    }, i * 12);
  }
}

function drawConf() {
  confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  for (let i = confParts.length - 1; i >= 0; i--) {
    const p = confParts[i];
    p.x  += p.vx;
    p.y  += p.vy;
    p.vy += 0.08;
    p.vx *= 0.99;
    p.rot += p.rotSpd;
    if (p.y > confettiCanvas.height + 20) { confParts.splice(i, 1); continue; }
    confCtx.save();
    confCtx.translate(p.x, p.y);
    confCtx.rotate(p.rot * Math.PI / 180);
    confCtx.globalAlpha = Math.min(1, p.life);
    confCtx.fillStyle = p.color;
    if (p.shape === 'rect') {
      confCtx.fillRect(-p.r / 2, -p.r * 1.5, p.r, p.r * 3);
    } else {
      confCtx.beginPath();
      confCtx.arc(0, 0, p.r / 2, 0, Math.PI * 2);
      confCtx.fill();
    }
    confCtx.restore();
  }
  requestAnimationFrame(drawConf);
}
drawConf();

/* ================================================================
   UNLOCK PAGE PARTICLES
================================================================ */
const ulCanvas = document.getElementById("unlockParticles");
const ulCtx    = ulCanvas.getContext("2d");
let ulParts    = [];

function resizeUL() {
  ulCanvas.width  = window.innerWidth;
  ulCanvas.height = window.innerHeight;
}
resizeUL();
window.addEventListener("resize", resizeUL);

function initULParts(n = 70) {
  ulParts = [];
  for (let i = 0; i < n; i++) {
    const hues = [320, 280, 195, 45, 150];
    ulParts.push({
      x: Math.random() * ulCanvas.width,
      y: Math.random() * ulCanvas.height,
      vx: (Math.random() - .5) * .5,
      vy: (Math.random() - .5) * .5,
      r: Math.random() * 2.8 + .4,
      a: Math.random() * .55 + .15,
      hue: hues[Math.floor(Math.random() * hues.length)],
      pulse: Math.random() * Math.PI * 2,
      pSpd:  .02 + Math.random() * .03
    });
  }
}
initULParts();

let ulActive = true;
function animateUL() {
  ulCtx.clearRect(0, 0, ulCanvas.width, ulCanvas.height);
  for (const p of ulParts) {
    p.x += p.vx; p.y += p.vy;
    p.pulse += p.pSpd;
    if (p.x < 0) p.x = ulCanvas.width;
    if (p.x > ulCanvas.width) p.x = 0;
    if (p.y < 0) p.y = ulCanvas.height;
    if (p.y > ulCanvas.height) p.y = 0;
    const alpha = p.a * (.7 + .3 * Math.sin(p.pulse));
    const r2    = p.r * (1 + .2 * Math.sin(p.pulse));
    ulCtx.shadowBlur  = 6;
    ulCtx.shadowColor = `hsl(${p.hue},100%,70%)`;
    ulCtx.beginPath();
    ulCtx.arc(p.x, p.y, r2, 0, Math.PI * 2);
    ulCtx.fillStyle = `hsla(${p.hue},100%,70%,${alpha})`;
    ulCtx.fill();
    ulCtx.shadowBlur = 0;
  }
  if (ulActive) requestAnimationFrame(animateUL);
}
animateUL();

/* ================================================================
   UNLOCK LOGIC
================================================================ */
function tryUnlock() {
  const val = keyInput.value.trim();
  if (val === SECRET_KEY) {
    unlockError.classList.remove("visible");
    inputWrap.classList.remove("error");
    // Final sparkle blast on unlock
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        spawnSparkleBlast(
          window.innerWidth * (.2 + Math.random() * .6),
          window.innerHeight * (.2 + Math.random() * .6)
        );
      }, i * 120);
    }
    startMusic();
    ulActive = false;
    setTimeout(() => {
      unlockPage.classList.add("exit");
      setTimeout(() => {
        unlockPage.style.display = "none";
        mainPage.classList.add("active");
        initMain();
      }, 750);
    }, 900);
  } else {
    inputWrap.classList.add("error");
    unlockError.classList.add("visible");
    inputWrap.classList.add("shake");
    // Error burst
    spawnSparkleBlast(
      document.getElementById("inputWrap").getBoundingClientRect().left + 100,
      document.getElementById("inputWrap").getBoundingClientRect().top
    );
    setTimeout(() => inputWrap.classList.remove("shake"), 550);
    keyInput.value = "";
    keyInput.focus();
  }
}

unlockBtn.addEventListener("click", tryUnlock);
keyInput.addEventListener("keydown", e => {
  if (e.key === "Enter") { tryUnlock(); return; }
  inputWrap.classList.remove("error");
  unlockError.classList.remove("visible");
});

/* ================================================================
   MAIN PAGE INIT
================================================================ */
function initMain() {
  initMainBackground();
  initHeartCanvas();
  startTerminalTyping();
  updateCountdown();
  updateDaysAlive();
  updateUptoNow();
  setInterval(updateCountdown, 1000);
  setInterval(updateDaysAlive, 60000);
  setInterval(updateUptoNow, 1000);
  startSpecialCountdown();
  sparkBurst();
  launchConfetti();
  updateBdayCount();
}

/* ================================================================
   DAYS ALIVE COUNTER
================================================================ */
function updateDaysAlive() {
  const now  = new Date();
  const ms   = now - DOB;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const current = parseInt(daysAliveEl.textContent.replace(/,/g, "")) || 0;
  if (current === days) return;
  animateCount(daysAliveEl, current, days, 1400);
}

function animateCount(el, from, to, duration) {
  const start = performance.now();
  function step(ts) {
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(from + (to - from) * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ================================================================
   HOURS / MINUTES / SECONDS UPTO NOW
================================================================ */
function updateUptoNow() {
  const now = new Date();
  const ms  = now - DOB;
  const totalSecs = Math.floor(ms / 1000);
  const totalMins = Math.floor(ms / 60000);
  const totalHrs  = Math.floor(ms / 3600000);

  const hEl = document.getElementById("utnHours");
  const mEl = document.getElementById("utnMins");
  const sEl = document.getElementById("utnSecs");

  if (hEl) hEl.textContent = totalHrs.toLocaleString();
  if (mEl) mEl.textContent = totalMins.toLocaleString();
  if (sEl) sEl.textContent = totalSecs.toLocaleString();
}

/* ================================================================
   BIRTHDAY COUNT STAT
================================================================ */
function updateBdayCount() {
  const now = new Date();
  const age = now.getFullYear() - 2005;
  if (bdayCount) bdayCount.textContent = age + " 🎂";
}

/* ================================================================
   LIVE COUNTDOWN TIMER (age breakdown)
================================================================ */
function updateCountdown() {
  const now = new Date();
  let years   = now.getFullYear() - DOB.getFullYear();
  let months  = now.getMonth()    - DOB.getMonth();
  let days    = now.getDate()     - DOB.getDate();
  let hours   = now.getHours()    - DOB.getHours();
  let minutes = now.getMinutes()  - DOB.getMinutes();
  let seconds = now.getSeconds()  - DOB.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--;   }
  if (hours   < 0) { hours   += 24; days--;    }
  if (days    < 0) {
    const pm = new Date(now.getFullYear(), now.getMonth(), 0);
    days  += pm.getDate(); months--;
  }
  if (months  < 0) { months += 12; years--;    }

  const pad = n => String(n).padStart(2, "0");
  const secEl = document.getElementById("cdSecs");
  const prev = secEl ? secEl.textContent : "00";
  document.getElementById("cdYears").textContent  = pad(years);
  document.getElementById("cdMonths").textContent = pad(months);
  document.getElementById("cdDays").textContent   = pad(days);
  document.getElementById("cdHours").textContent  = pad(hours);
  document.getElementById("cdMins").textContent   = pad(minutes);
  document.getElementById("cdSecs").textContent   = pad(seconds);

  // Flip animation on seconds change
  if (secEl && prev !== pad(seconds)) {
    secEl.style.animation = "none";
    secEl.offsetHeight;
    secEl.style.animation = "cdFlip .4s ease";
  }
}

(function injectFlipStyle() {
  const s = document.createElement("style");
  s.textContent = `@keyframes cdFlip{0%{transform:scaleY(.6);opacity:.4;}100%{transform:scaleY(1);opacity:1;}}`;
  document.head.appendChild(s);
})();

/* ================================================================
   HEART CANVAS (glowing particle heart)
================================================================ */
const hCtx = heartCanvas.getContext("2d");
let hp = [], hFrame = 0;

function heartXY(t) {
  const x =  16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
  return { x, y };
}
function resizeHeart() {
  heartCanvas.width  = heartCanvas.parentElement.offsetWidth;
  heartCanvas.height = heartCanvas.parentElement.offsetHeight;
}
function buildHeartParticles() {
  hp = [];
  const cx    = heartCanvas.width / 2;
  const cy    = heartCanvas.height / 2;
  const scale = Math.min(heartCanvas.width, heartCanvas.height) * 0.027;
  // Outline
  for (let i = 0; i < 380; i++) {
    const t = (i / 380) * Math.PI * 2;
    const h = heartXY(t);
    hp.push(makeParticle(cx + h.x * scale, cy + h.y * scale, cx, cy, 1.5, 2.8));
  }
  // Fill
  for (let i = 0; i < 320; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = Math.random();
    const h = heartXY(t);
    const s2 = scale * (.5 + r * .5);
    hp.push(makeParticle(cx + h.x * s2 * r, cy + h.y * s2 * r, cx, cy, .6, 1.6));
  }
}
function makeParticle(tx, ty, cx, cy, rMin, rMax) {
  const hues = [305, 320, 340, 270, 290];
  return {
    tx, ty,
    x:  cx + (Math.random() - .5) * heartCanvas.width  * 1.2,
    y:  cy + (Math.random() - .5) * heartCanvas.height * 1.2,
    vx: 0, vy: 0,
    r:  rMin + Math.random() * (rMax - rMin),
    hue: hues[Math.floor(Math.random() * hues.length)] + Math.random() * 20,
    phase: Math.random() * Math.PI * 2,
    spd:  .018 + Math.random() * .035
  };
}
function initHeartCanvas() {
  resizeHeart();
  buildHeartParticles();
  window.addEventListener("resize", () => { resizeHeart(); buildHeartParticles(); });
  animateHeart();
}
function animateHeart() {
  hFrame++;
  hCtx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);
  const cx = heartCanvas.width / 2, cy = heartCanvas.height / 2;
  const grd = hCtx.createRadialGradient(cx, cy, 0, cx, cy, heartCanvas.height * .48);
  grd.addColorStop(0,   "rgba(255,45,120,.09)");
  grd.addColorStop(.55, "rgba(177,79,255,.04)");
  grd.addColorStop(1,   "rgba(0,0,0,0)");
  hCtx.fillStyle = grd;
  hCtx.fillRect(0, 0, heartCanvas.width, heartCanvas.height);

  for (const p of hp) {
    const dx = p.tx - p.x, dy = p.ty - p.y;
    p.vx += dx * .055; p.vy += dy * .055;
    p.vx *= .80;       p.vy *= .80;
    p.x  += p.vx;      p.y  += p.vy;
    p.phase += p.spd;
    const pulse = .65 + .38 * Math.sin(p.phase + hFrame * .025);
    const r     = p.r * pulse;
    const a     = .45 + .5  * Math.sin(p.phase);
    hCtx.shadowBlur  = 10;
    hCtx.shadowColor = `hsl(${p.hue},100%,60%)`;
    hCtx.beginPath();
    hCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
    hCtx.fillStyle = `hsla(${p.hue},100%,68%,${a})`;
    hCtx.fill();
  }
  hCtx.shadowBlur = 0;
  requestAnimationFrame(animateHeart);
}

/* ================================================================
   VIDEO MODAL — PARTICLE BACKGROUND
================================================================ */
const vmpCtx = vmParticleCanvas.getContext("2d");
let vmpParts = [];
let vmpActive = false;

function resizeVMP() {
  vmParticleCanvas.width  = window.innerWidth;
  vmParticleCanvas.height = window.innerHeight;
}
resizeVMP();
window.addEventListener("resize", resizeVMP);

function initVMParticles() {
  vmpParts = [];
  for (let i = 0; i < 80; i++) {
    const hues = [320, 280, 195, 45];
    vmpParts.push({
      x: Math.random() * vmParticleCanvas.width,
      y: Math.random() * vmParticleCanvas.height,
      vx: (Math.random() - .5) * .6,
      vy: (Math.random() - .5) * .6,
      r: .8 + Math.random() * 2.5,
      a: Math.random() * .5 + .2,
      hue: hues[Math.floor(Math.random() * hues.length)],
      pulse: Math.random() * Math.PI * 2,
      pSpd: .015 + Math.random() * .025
    });
  }
}
initVMParticles();

function animateVMP() {
  if (!vmpActive) return;
  vmpCtx.clearRect(0, 0, vmParticleCanvas.width, vmParticleCanvas.height);
  for (const p of vmpParts) {
    p.x += p.vx; p.y += p.vy;
    p.pulse += p.pSpd;
    if (p.x < 0) p.x = vmParticleCanvas.width;
    if (p.x > vmParticleCanvas.width) p.x = 0;
    if (p.y < 0) p.y = vmParticleCanvas.height;
    if (p.y > vmParticleCanvas.height) p.y = 0;
    const alpha = p.a * (.6 + .4 * Math.sin(p.pulse));
    vmpCtx.shadowBlur  = 5;
    vmpCtx.shadowColor = `hsl(${p.hue},100%,70%)`;
    vmpCtx.beginPath();
    vmpCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    vmpCtx.fillStyle = `hsla(${p.hue},100%,70%,${alpha})`;
    vmpCtx.fill();
    vmpCtx.shadowBlur = 0;
  }
  requestAnimationFrame(animateVMP);
}

/* ================================================================
   VIDEO MODAL FLOATING HEARTS
================================================================ */
function spawnVMHeart() {
  if (!videoModal.classList.contains("open")) return;
  const el = document.createElement("div");
  el.className = "vm-heart-float";
  el.textContent = Math.random() > .5 ? "🩶" : "💖";
  el.style.left = Math.random() * 95 + "%";
  const dur = 5 + Math.random() * 7;
  el.style.animationDuration = dur + "s";
  el.style.fontSize = (.9 + Math.random() * 1.3) + "rem";
  vmHearts.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}

/* ================================================================
   SPECIAL COUNTDOWN (20s → floating video button)
================================================================ */
const RING_C = 301.6;

function startSpecialCountdown() {
  let left = 20;
  spcRing.style.strokeDasharray  = RING_C;
  spcRing.style.strokeDashoffset = "0";
  specialOverlay.style.pointerEvents = "none";

  const iv = setInterval(() => {
    left--;
    spcNum.textContent = left;
    spcRing.style.strokeDashoffset = RING_C * (1 - left / 20);
    if (left <= 0) {
      clearInterval(iv);
      spcCountdown.style.display = "none";
      // Show floating video button
      if (floatVideoWrap) floatVideoWrap.style.display = "flex";
      specialOverlay.style.display = "none";
    }
  }, 1000);
}

floatVideoBtn && floatVideoBtn.addEventListener("click", openVideo);

/* ================================================================
   VIDEO MODAL
================================================================ */
function openVideo() {
  videoModal.classList.add("open");
  pauseMusic();
  vmpActive = true;
  animateVMP();
  setInterval(spawnVMHeart, 1200);

  birthdayVideo.load();
  birthdayVideo.play().catch(() => {
    birthdayVideo.style.display = "none";
    vmPlaceholder.style.display = "flex";
  });
  downloadBtn.href = "birthday-video.mp4";
  vmPlayBtn.textContent = "⏸ Pause";
}
function closeVideo() {
  videoModal.classList.remove("open");
  birthdayVideo.pause();
  birthdayVideo.currentTime = 0;
  vmPlayBtn.textContent = "▶ Play";
  vmpActive = false;
  vmpCtx.clearRect(0, 0, vmParticleCanvas.width, vmParticleCanvas.height);
  resumeMusic();
}

backBtn.addEventListener("click", closeVideo);

vmPlayBtn.addEventListener("click", () => {
  if (birthdayVideo.paused) {
    birthdayVideo.play();
    vmPlayBtn.textContent = "⏸ Pause";
  } else {
    birthdayVideo.pause();
    vmPlayBtn.textContent = "▶ Play";
  }
});
birthdayVideo.addEventListener("ended", () => {
  vmPlayBtn.textContent = "▶ Play";
  resumeMusic();
});
videoModal.addEventListener("click", e => {
  if (e.target === videoModal || e.target.classList.contains("vm-backdrop")) closeVideo();
});

/* ================================================================
   SPARK BURST (main page entry)
================================================================ */
function sparkBurst() {
  const EMOJIS2 = ["✨","🩶","💖","💫","🌟","🎀","💝"];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.style.cssText = `
        position:fixed;
        left:${5 + Math.random()*90}vw;
        top:${5 + Math.random()*90}vh;
        font-size:${1 + Math.random()*2}rem;
        pointer-events:none;z-index:9998;
        opacity:0;
        animation:floatUp ${1.5 + Math.random()*2}s ease forwards;
      `;
      el.textContent = EMOJIS2[Math.floor(Math.random() * EMOJIS2.length)];
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }, i * 60);
  }
  // Also do confetti-style sparkle blasts
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      spawnSparkleBlast(
        window.innerWidth * Math.random(),
        window.innerHeight * (.1 + Math.random() * .5)
      );
    }, i * 150);
  }
}

/* ================================================================
   KEYBOARD SHORTCUTS
================================================================ */
document.addEventListener("keydown", e => {
  if (mainPage.classList.contains("active")) {
    if (e.key === "Escape" && videoModal.classList.contains("open")) closeVideo();
  }
});

/* ================================================================
   TERMINAL TYPING
================================================================ */
const TOKENS = [
  ["// HAPPY BIRTHDAY Jahnavi Yarramsetti ✨", "tc-cmt", true],
  ["// Compiled Bday Gurl 🩶",                "tc-cmt", true],
  ["",                                         "",       true],
  ["const",                                    "tc-kw",  false],
  [" us ",                                     "tc-w",   false],
  ["=",                                        "tc-w",   false],
  [" {",                                       "tc-w",   true],
  ["    her",                                  "tc-key", false],
  [": ",                                       "tc-w",   false],
  ['"Jaanu"',                                  "tc-str", false],
  [",",                                        "tc-w",   true],
  ["    me",                                   "tc-key", false],
  [": ",                                       "tc-w",   false],
  ['"Veera"',                                  "tc-str", false],
  [",",                                        "tc-w",   true],
  ["    status",                               "tc-key", false],
  [": ",                                       "tc-w",   false],
  ['"Forever ✨"',                             "tc-str", true],
  ["};",                                       "tc-w",   true],
  ["",                                         "",       true],
  ["// System Configuration",                  "tc-cmt", true],
  ["her",                                      "tc-key", false],
  [".",                                        "tc-w",   false],
  ["birthday",                                 "tc-fn",  false],
  [" = {",                                     "tc-w",   true],
  ["    date",                                 "tc-key", false],
  [": ",                                       "tc-w",   false],
  ['"28.05.2005"',                             "tc-str", false],
  [",",                                        "tc-w",   true],
  ["    happinessLevel",                       "tc-key", false],
  [": ",                                       "tc-w",   false],
  ["MAX_INT",                                  "tc-num", true],
  ["};",                                       "tc-w",   true],
  ["",                                         "",       true],
  ["// Core Functions",                        "tc-cmt", true],
  ["function",                                 "tc-kw",  false],
  [" celebrate",                               "tc-fn",  false],
  ["() {",                                     "tc-w",   true],
  ["    while",                                "tc-kw",  false],
  ["(true) {",                                 "tc-w",   true],
  ["        sendWishes",                       "tc-fn",  false],
  ["();",                                      "tc-w",   true],
  ["        createMemories",                   "tc-fn",  false],
  ["();",                                      "tc-w",   true],
  ["    }",                                    "tc-w",   true],
  ["}",                                        "tc-w",   true],
  ["",                                         "",       true],
  ["// Execute",                               "tc-cmt", true],
  ["try",                                      "tc-kw",  false],
  [" {",                                       "tc-w",   true],
  ["    celebrate",                            "tc-fn",  false],
  ["();",                                      "tc-w",   true],
  ["} ",                                       "tc-w",   false],
  ["catch",                                    "tc-kw",  false],
  ["(Friendship) {",                           "tc-w",   true],
  ['    console',                              "tc-fn",  false],
  ['.error(',                                  "tc-w",   false],
  ['"Impossible to stop our Friendship 🩶"',   "tc-str", false],
  [");",                                       "tc-w",   true],
  ["}",                                        "tc-w",   true],
  ["",                                         "",       true],
  ["/* OUTPUT:",                               "tc-cmt", true],
  ["✨ You're Amazing",                         "tc-out", true],
  ["🩶 My Junior",                             "tc-out", true],
  ["✨ Forever Friend",                         "tc-out", true],
  ["✨ Extrovert and Daring",                   "tc-out", true],
  ["🩶 Happy Birthday Beautiful Girl",         "tc-out", true],
  ["*/",                                       "tc-cmt", true],
];

let tIdx = 0, cIdx = 0, tRun = 0;
const OUTPUT_START_IDX = TOKENS.findIndex(t => t[0] === "/* OUTPUT:");

function typeNext() {
  if (tIdx >= TOKENS.length) {
    setTimeout(() => {
      terminalBody.scrollTop = 0;
      setTimeout(startTerminalTyping, 600);
    }, 4000);
    return;
  }
  const [text, cls, nl] = TOKENS[tIdx];

  // Extra pause + separator before OUTPUT section
  if (tIdx === OUTPUT_START_IDX && cIdx === 0) {
    terminalBody.scrollTop = terminalBody.scrollHeight;
    const sep = document.createElement("div");
    sep.className = "term-output-sep";
    sep.innerHTML = "─".repeat(32);
    terminalBody.insertBefore(sep, termCursor);
    tIdx++; cIdx = 0;
    setTimeout(typeNext, 600);
    return;
  }

  if (text === "") {
    terminalBody.insertBefore(document.createElement("br"), termCursor);
    tIdx++; cIdx = 0;
    terminalBody.scrollTop = terminalBody.scrollHeight;
    setTimeout(typeNext, 90);
    return;
  }

  const spanKey = "r" + tRun + "-t" + tIdx;

  if (cIdx === 0) {
    const span = document.createElement("span");
    span.className = cls || "tc-w";
    span.dataset.spanKey = spanKey;
    if (tIdx > 0) {
      const prev = TOKENS[tIdx - 1];
      if (prev[2]) terminalBody.insertBefore(document.createElement("br"), termCursor);
    }
    terminalBody.insertBefore(span, termCursor);
  }

  const span = terminalBody.querySelector("[data-span-key=\"" + spanKey + "\"]");
  if (!span) { tIdx++; cIdx = 0; setTimeout(typeNext, 30); return; }

  span.textContent += text[cIdx];
  cIdx++;
  terminalBody.scrollTop = terminalBody.scrollHeight;

  if (cIdx >= text.length) {
    tIdx++; cIdx = 0;
    const isOut = cls === "tc-out";
    const delay = (nl ? (isOut ? 500 : 100) : 0) + 20 + Math.random() * 50;
    setTimeout(typeNext, delay);
  } else {
    const d = text[cIdx - 1] === " " ? 18 : 18 + Math.random() * 28;
    setTimeout(typeNext, d);
  }
}

function startTerminalTyping() {
  tRun++;
  terminalBody.innerHTML = "";
  terminalBody.appendChild(termCursor);
  tIdx = 0; cIdx = 0;
  setTimeout(typeNext, 900);
}

/* ================================================================
   INTERACTIVE MAIN PAGE BACKGROUND (Aurora + Mouse-reactive)
================================================================ */
let mainBgCanvas, mainBgCtx, mainBgActive = false;
let mainMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let mainBgParticles = [];
let auroraTime = 0;
let mainBgRaf;

function initMainBackground() {
  // Create canvas if not exists
  if (!mainBgCanvas) {
    mainBgCanvas = document.createElement("canvas");
    mainBgCanvas.id = "mainBgCanvas";
    mainBgCanvas.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:1;";
    document.getElementById("mainPage").prepend(mainBgCanvas);
    mainBgCtx = mainBgCanvas.getContext("2d");
  }
  resizeMainBg();
  initMainBgParticles();
  mainBgActive = true;

  // Track mouse over main page
  document.getElementById("mainPage").addEventListener("mousemove", e => {
    mainMouse.x = e.clientX;
    mainMouse.y = e.clientY;
  });

  animateMainBg();
}

function resizeMainBg() {
  if (!mainBgCanvas) return;
  mainBgCanvas.width  = window.innerWidth;
  mainBgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeMainBg);

function initMainBgParticles() {
  mainBgParticles = [];
  const count = Math.min(120, Math.floor(window.innerWidth / 14));
  for (let i = 0; i < count; i++) {
    const hues = [305, 195, 270, 45, 320];
    mainBgParticles.push({
      x:  Math.random() * window.innerWidth,
      y:  Math.random() * window.innerHeight,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35,
      r:  .6 + Math.random() * 2.2,
      hue: hues[Math.floor(Math.random() * hues.length)] + Math.random() * 20,
      alpha: .15 + Math.random() * .35,
      phase: Math.random() * Math.PI * 2,
      pSpd: .008 + Math.random() * .018,
      // Attraction to mouse
      mass: .003 + Math.random() * .005
    });
  }
}

function drawAurora(ctx, w, h, t) {
  // Three flowing aurora bands
  const auroraConfigs = [
    { hue: 280, y: h * .28, amp: h * .09, freq: .0014, alpha: .07, speed: .41 },
    { hue: 195, y: h * .52, amp: h * .10, freq: .0012, alpha: .06, speed: .33 },
    { hue: 320, y: h * .72, amp: h * .08, freq: .0016, alpha: .07, speed: .55 },
  ];

  for (const cfg of auroraConfigs) {
    ctx.save();
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0,   `hsla(${cfg.hue},80%,55%,0)`);
    grad.addColorStop(.2,  `hsla(${cfg.hue},90%,62%,${cfg.alpha})`);
    grad.addColorStop(.5,  `hsla(${cfg.hue + 30},85%,65%,${cfg.alpha * 1.4})`);
    grad.addColorStop(.8,  `hsla(${cfg.hue},90%,62%,${cfg.alpha})`);
    grad.addColorStop(1,   `hsla(${cfg.hue},80%,55%,0)`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = h * .12;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const wave1 = Math.sin(x * cfg.freq + t * cfg.speed) * cfg.amp;
      const wave2 = Math.sin(x * cfg.freq * 1.7 + t * cfg.speed * .6) * cfg.amp * .4;
      // Mouse warp
      const mdx = x - mainMouse.x;
      const mdy = cfg.y - mainMouse.y;
      const mDist = Math.sqrt(mdx*mdx + mdy*mdy);
      const warp = mDist < 300 ? (1 - mDist/300) * 35 * (mdy / (mDist || 1)) : 0;
      const y = cfg.y + wave1 + wave2 + warp;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.globalAlpha = 1;
    ctx.stroke();
    ctx.restore();
  }
}

function drawGrid(ctx, w, h, t) {
  // Subtle moving grid
  const spacing = 80;
  const offsetX = (t * 8) % spacing;
  const offsetY = (t * 5) % spacing;
  ctx.save();
  ctx.strokeStyle = "rgba(177,79,255,0.025)";
  ctx.lineWidth = .5;
  for (let x = -spacing + offsetX; x < w + spacing; x += spacing) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = -spacing + offsetY; y < h + spacing; y += spacing) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.restore();
}

function animateMainBg() {
  if (!mainBgActive) return;
  const w = mainBgCanvas.width, h = mainBgCanvas.height;
  mainBgCtx.clearRect(0, 0, w, h);
  auroraTime += .012;

  // Draw grid
  drawGrid(mainBgCtx, w, h, auroraTime);

  // Draw aurora layers
  drawAurora(mainBgCtx, w, h, auroraTime);

  // Draw interactive particles
  for (const p of mainBgParticles) {
    // Mouse attraction
    const dx = mainMouse.x - p.x;
    const dy = mainMouse.y - p.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 220) {
      const force = (1 - dist / 220) * p.mass;
      p.vx += dx * force;
      p.vy += dy * force;
    }
    // Speed damping
    p.vx *= 0.972; p.vy *= 0.972;
    p.x  += p.vx;  p.y  += p.vy;
    p.phase += p.pSpd;

    // Wrap
    if (p.x < -10)  p.x = w + 10;
    if (p.x > w+10) p.x = -10;
    if (p.y < -10)  p.y = h + 10;
    if (p.y > h+10) p.y = -10;

    const a = p.alpha * (.7 + .3 * Math.sin(p.phase));
    const r = p.r * (1 + .2 * Math.sin(p.phase));

    // Draw connection lines to nearby particles
    for (const q of mainBgParticles) {
      const lx = p.x - q.x, ly = p.y - q.y;
      const ld = Math.sqrt(lx*lx + ly*ly);
      if (ld < 90 && ld > 0) {
        mainBgCtx.beginPath();
        mainBgCtx.moveTo(p.x, p.y);
        mainBgCtx.lineTo(q.x, q.y);
        mainBgCtx.strokeStyle = `hsla(${p.hue},80%,70%,${(1 - ld/90) * .08})`;
        mainBgCtx.lineWidth = .5;
        mainBgCtx.stroke();
      }
    }

    mainBgCtx.shadowBlur  = 8;
    mainBgCtx.shadowColor = `hsl(${p.hue},100%,65%)`;
    mainBgCtx.beginPath();
    mainBgCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
    mainBgCtx.fillStyle = `hsla(${p.hue},100%,72%,${a})`;
    mainBgCtx.fill();
  }
  mainBgCtx.shadowBlur = 0;

  mainBgRaf = requestAnimationFrame(animateMainBg);
}
console.log("%c🩶 Happy Birthday Jahnavi Yarramsetti! 🩶", "font-size:22px;color:#ff2d78;font-family:serif;font-style:italic;");
console.log("%c✨ Made with love by Veera ✨", "font-size:14px;color:#b14fff;font-family:monospace;");
console.log("%cAge in days: " + Math.floor((Date.now() - new Date(2005,4,28).getTime()) / 86400000), "font-size:12px;color:#00d4ff;");
