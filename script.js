<script src="script.js"></script>
const slides = document.querySelectorAll(".slide");
let index = 0;

const music = document.getElementById("music");
const soundBtn = document.getElementById("soundBtn");

function goSlide(i) {
  slides[index].classList.remove("active");
  slides[index].classList.add("exit");

  setTimeout(() => {
    slides[index].classList.remove("exit");
    index = i;
    slides[index].classList.add("active");
  }, 200);

  if (i === 1) {
    music.volume = 0.5;
    music.play().then(() => { soundBtn.innerText = "🔊 Sound On"; }).catch(()=>{});
  }
}

function openDetail(text) {
  document.getElementById("detailText").innerText = text;
  goSlide(2);
}

function toggleSound() {
  if (music.paused) {
    music.volume = 0.5;
    music.play().then(()=>{soundBtn.innerText="🔊 Sound On";}).catch(()=>{});
  } else {
    music.pause();
    soundBtn.innerText="🔇 Sound Off";
  }
}

soundBtn.addEventListener("click", toggleSound);

// Generate Stars / Bubbles
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const starCount = isMobile ? 35 : 70;
for(let i=0;i<starCount;i++){
  let star = document.createElement("div");
  star.className="star";
  star.style.left = Math.random()*100+"%";
  star.style.top = Math.random()*100+"%";
  star.style.animationDuration = (4+Math.random()*4)+"s";
  document.body.appendChild(star);
}

// Shooting Stars / Swimming Fish
setInterval(()=>{
  let s=document.createElement("div");
  s.className="shooting-star";
  s.style.top = Math.random()*40+"%";
  s.style.left="-10%";
  document.body.appendChild(s);
  setTimeout(()=>s.remove(), 9000);
}, 4000);
