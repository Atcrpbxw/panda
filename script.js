const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");
const music = document.getElementById("bgMusic");

/* ======================
   ตั้งค่าเสียงเพลง
====================== */
const TARGET_VOLUME = 0.5; // เสียงสูงสุด
const FADE_DURATION = 3000; // 3 วินาที

music.volume = 0; // เริ่มจากเงียบ

function fadeInMusic() {
    let currentVolume = 0;
    const step = TARGET_VOLUME / (FADE_DURATION / 100);

    const fade = setInterval(() => {
        currentVolume += step;
        if (currentVolume >= TARGET_VOLUME) {
            music.volume = TARGET_VOLUME;
            clearInterval(fade);
        } else {
            music.volume = currentVolume;
        }
    }, 100);
}

// พยายามเล่นเพลงทันทีเมื่อเข้าเว็บ
window.addEventListener("load", () => {
    music.play().then(() => {
        fadeInMusic();
    }).catch(() => {
        console.log("Autoplay ถูกบล็อก รอการคลิกครั้งแรก");
    });
});

// ถ้าผู้ใช้คลิกครั้งแรก → เล่น + fade in
document.addEventListener("click", () => {
    if (music.paused) {
        music.play().then(() => {
            fadeInMusic();
        });
    }
}, { once: true });

/* ======================
   ซองจดหมาย
====================== */

// เปิด / ปิด ซอง
envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");
});

// เปิดอ่านเต็มจอ
letter.addEventListener("click", (e) => {
    e.stopPropagation();
    overlay.classList.add("show");
});

// ปิด overlay
closeBtn.addEventListener("click", () => {
    overlay.classList.remove("show");
});

// คลิกพื้นหลังเพื่อปิด
overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        overlay.classList.remove("show");
    }
});
const vinyl = document.getElementById("vinyl");

// เมื่อเพลงเล่น → หมุน
music.addEventListener("play", () => {
    vinyl.classList.add("spinning");
});

// เมื่อเพลงหยุด → หยุดหมุน
music.addEventListener("pause", () => {
    vinyl.classList.remove("spinning");
});


const heartIcons = ["❤", "💗", "💖"];

function spawnHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 14 + 18 + "px";
    heart.style.animationDuration = Math.random() * 6 + 10 + "s";
    heart.style.opacity = Math.random() * 0.4 + 0.4;

    document.querySelector(".hearts-bg").appendChild(heart);

    setTimeout(() => heart.remove(), 18000);
}

/* ====== ให้ร่วงทันทีตอนโหลด ====== */
for (let i = 0; i < 15; i++) {
    setTimeout(spawnHeart, i * 120);
}

/* ====== ร่วงต่อเนื่องช้า ๆ ====== */
setInterval(spawnHeart, 800);

/* ===== พื้นผิวขูดแบบหรู ===== */
const canvas = document.getElementById('scratchCanvas');
const ctx = canvas.getContext('2d');

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

// overlay สีเทา
ctx.fillStyle = '#999';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.globalCompositeOperation = 'destination-out';

let isDrawing = false;
let lastX = 0;
let lastY = 0;

const brushRadius = 25;

// เริ่มวาด
function startDraw(x, y) {
    isDrawing = true;
    lastX = x;
    lastY = y;
}

// วาด brush
function draw(x, y) {
    if (!isDrawing) return;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.lineWidth = brushRadius * 2;
    ctx.lineCap = 'round';
    ctx.stroke();
    lastX = x;
    lastY = y;

    checkCleared();
}

// หยุดวาด
function endDraw() {
    isDrawing = false;
}

// ตรวจสอบ % ที่ขูด
function checkCleared() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparentPixels++;
    }

    const percent = (transparentPixels / (canvas.width * canvas.height)) * 100;

    if (percent > 80) { // ต้องขูด 80% ถึงหาย
        canvas.style.display = 'none'; // ลบ overlay
    }
}

// Mouse events
canvas.addEventListener('mousedown', e => startDraw(e.offsetX, e.offsetY));
canvas.addEventListener('mousemove', e => draw(e.offsetX, e.offsetY));
canvas.addEventListener('mouseup', endDraw);
canvas.addEventListener('mouseleave', endDraw);

// Touch events
canvas.addEventListener('touchstart', e => {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    startDraw(touch.clientX - rect.left, touch.clientY - rect.top);
});
canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    draw(touch.clientX - rect.left, touch.clientY - rect.top);
});
canvas.addEventListener('touchend', e => {
    e.preventDefault();
    endDraw();
});
