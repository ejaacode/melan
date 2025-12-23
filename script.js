const area = document.getElementById("fingerArea");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const text = area.querySelector("span");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");
const colorBtns = document.querySelectorAll(".color");

let currentColor = "#ec4899"; // default pink
let hasGenerated = false;     // pengunci tap

// PILIH WARNA
colorBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    colorBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentColor = btn.dataset.color;
  });
});

// TAP AREA (HANYA SEKALI)
area.addEventListener("click", () => {
  if (hasGenerated) return;

  hasGenerated = true;

  text.style.display = "none";
  canvas.style.display = "block";
  generateFingerprint();

  downloadBtn.disabled = false;
  resetBtn.disabled = false;
  area.style.cursor = "default";
});

// GENERATE SIDIK JARI
function generateFingerprint() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = currentColor;
  ctx.lineCap = "round";

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const scale = 0.60;

  for (let r = 10; r < 170; r += 3) {
    ctx.beginPath();
    let started = false;

    ctx.lineWidth = Math.random() * 0.7 + 0.6;
    ctx.globalAlpha = Math.random() * 0.35 + 0.65;

    for (let a = 0; a <= Math.PI * 2; a += 0.03) {
      const noise =
        Math.sin(a * 4 + r * 0.2) * 4 +
        Math.cos(a * 2) * 2;

      const x =
        cx + Math.cos(a) * ((r * 0.8 + noise) * scale);

      const y =
        cy + Math.sin(a) * ((r * 1.3 + noise) * scale);

      if (Math.random() > 0.12) {
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      } else {
        started = false;
      }
    }

    ctx.stroke();
  }

  ctx.globalAlpha = 1;
}

// BUAT ULANG
resetBtn.addEventListener("click", () => {
  hasGenerated = false;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvas.style.display = "none";
  text.style.display = "block";

  downloadBtn.disabled = true;
  resetBtn.disabled = true;

  area.style.cursor = "pointer";
});

// DOWNLOAD GAMBAR
downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "fingerprint-art.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});