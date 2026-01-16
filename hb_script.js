const start = document.getElementById("start");
const memories = document.getElementById("memories");
const letter = document.getElementById("letter");
const textEl = document.getElementById("text");
const music = document.getElementById("music");

const message = `
Хайрдаа илгээх сэтгэлийн үг ❤️

Өнөөдөр чиний минь төрсөн өдөр. Юуны түрүүнд төрүүлж өсгөсөн ээжид нь талархаж байгаагаа хэлэх нь зөв байх, Баярлалаа ээжээ😊
Ийнхүү чамдаа төрсөн өдрийн мэнд хүргье! Чи минь миний амьдралд орж ирснээр бүх зүйл илүү дулаан болсон. 
Инээмсэглэл чинь миний хамгийн дуртай мэдрэмж 😊
Чамдаа маш их хайртай шүү💖
`;

start.addEventListener("click", () => {
  start.style.display = "none";
  memories.classList.remove("hidden"); 
  music.play();
});

memories.addEventListener("click", () => {
  memories.classList.add("hidden");
  letter.classList.remove("hidden");
  typeText();
});

function typeText() {
  let i = 0;
  const speed = 40;

  function typing() {
    if (i < message.length) {
      textEl.innerHTML += message.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else {
      // ✨ Захиа дуусмагц cake гарч ирнэ
      document.getElementById("wish").classList.remove("hidden");
      enableBlow();
    }
  }
  typing();
}


const particles = document.querySelector(".particles");

for (let i = 0; i < 25; i++) {
  const p = document.createElement("span");
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 8 + Math.random() * 10 + "s";
  p.style.animationDelay = Math.random() * 5 + "s";
  particles.appendChild(p);
}

function enableBlow() {
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    const audioContext = new AudioContext();
    const mic = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    mic.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);

    function detectBlow() {
      analyser.getByteFrequencyData(data);
      let volume = data.reduce((a, b) => a + b) / data.length;

      if (volume > 50) {
        blowOut();
      } else {
        requestAnimationFrame(detectBlow);
      }
    }

    detectBlow();
  });
}

function blowOut() {
  document.querySelectorAll(".flame").forEach(f => {
    f.classList.add("off");
  });
}

function blowOut() {
  document.querySelectorAll(".flame").forEach(f => {
    f.classList.add("off");
  });

  // ✨ Wish message гаргах
  setTimeout(() => {
    document.getElementById("wishResult").classList.remove("hidden");
  }, 800);
}
