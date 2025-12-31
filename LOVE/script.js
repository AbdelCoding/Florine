// Elements
const revealBtn = document.getElementById("revealBtn");
const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("bgMusic");
const secretMessage = document.getElementById("secretMessage");
const counter = document.getElementById("counter");
const herName = document.getElementById("herName");
const myName = document.getElementById("myName");
const profileImg = document.getElementById("profileImage");
const finalLine = document.getElementById("finalLine");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");

// Photos
const photos = ["F1.jpg","F2.jpg","F3.jpg","F3.jpg"];
let photoIndex = 0;
let photoInterval = null;

// Text
const longMessage = `Florine…

For a year, we’ve shared moments that no one else knows,
laughs, little glances, and dreams whispered in silence.

Even though we weren’t officially together,
my heart has always been yours.

I want this new year to be the start
of something real, something ours,
something unforgettable.

Happy New Year, my love! 💖
And now… I want us to officially start our story,
together, hand in hand, heart to heart.

— Yours truly, Abdel 💫`;

let textIndex = 0;
let textTimer = null;

// Hearts
let heartsInterval = null;
function createHeart(){
  const heart = document.createElement("div");
  heart.className="heart";
  heart.innerHTML="💖";
  heart.style.left=Math.random()*100+"vw";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),7000);
}
function startHearts(){ heartsInterval=setInterval(createHeart,400); }
function stopHearts(){ clearInterval(heartsInterval); }

// Text typing
function startText(){ textTimer=setInterval(()=>{
  if(textIndex<longMessage.length){
    secretMessage.innerHTML += longMessage[textIndex];
    textIndex++;
  } else { clearInterval(textTimer); showConfetti(); }
},120);}
function stopText(){ clearInterval(textTimer); }

// Photo slideshow
function startSlideshow(){ photoInterval=setInterval(()=>{
  photoIndex=(photoIndex+1)%photos.length;
  profileImg.src=photos[photoIndex];
},4000);}
function stopSlideshow(){ clearInterval(photoInterval); }

// Counter
const startDate = new Date("2024-01-01");
function updateCounter(){
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff/86400000);
  const hours = Math.floor((diff/3600000)%24);
  const minutes = Math.floor((diff/60000)%60);
  counter.innerHTML=`💖 ${days} days ${hours}h ${minutes}min together`;
}
setInterval(updateCounter,1000);
updateCounter();

// Reveal
revealBtn.addEventListener("click", async ()=>{
  revealBtn.style.display="none";
  musicBtn.classList.remove("hidden");
  try{ await music.play(); } catch(e){ console.log("Audio blocked"); }

  profileImg.classList.add("profileBlink");
  herName.classList.add("kadigeGlow");
  myName.classList.add("glowBlink");

  startText();
  startHearts();
  startSlideshow();
});

// Music control
musicBtn.addEventListener("click", ()=>{
  if(music.paused){
    music.play();
    startText();
    startHearts();
    startSlideshow();
    musicBtn.textContent="⏸️ Pause music";
  } else {
    music.pause();
    stopText();
    stopHearts();
    stopSlideshow();
    musicBtn.textContent="▶️ Play music";
  }
});

// Confetti
function resizeCanvas(){ confettiCanvas.width=window.innerWidth; confettiCanvas.height=window.innerHeight; }
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let confettis=[];
function showConfetti(){
  for(let i=0;i<200;i++){
    confettis.push({x:Math.random()*window.innerWidth, y:Math.random()*window.innerHeight, r:Math.random()*6+2, d:Math.random()*10+5, color:`hsl(${Math.random()*360},100%,80%)`});
  }
  requestAnimationFrame(drawConfetti);
}
function drawConfetti(){
  ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confettis.forEach((c,i)=>{
    ctx.fillStyle=c.color;
    ctx.beginPath();
    ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
    ctx.fill();
    c.y+=c.d;
    if(c.y>window.innerHeight){ c.y=-10; c.x=Math.random()*window.innerWidth; }
  });
  requestAnimationFrame(drawConfetti);
}













