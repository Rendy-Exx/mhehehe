
// ===================================
// BACKGROUND STARS
// ===================================

for(let i=0;i<65;i++){
  const star=document.createElement("div");
  star.className="star";
  star.style.left=Math.random()*100+"%";
  star.style.top=Math.random()*100+"%";
  star.style.animationDelay=Math.random()*4+"s";

  document.getElementById("stars").appendChild(star);
}

// ===================================
// PAGE SYSTEM
// ===================================

const pages=[...document.querySelectorAll(".page")];
let current=0;

function render(index){
  pages.forEach(p=>p.classList.remove("active"));

  pages[index].classList.add("active");
  current=index;

  const step=Math.min(index+1,7);

  document.getElementById("counter").textContent=
    String(step).padStart(2,"0")+" / 07";

  document.getElementById("progress").style.width=
    (step/7*100)+"%";

  window.scrollTo({top:0,behavior:"smooth"});
}

function nextPage(){
  if(current<6) render(current+1);
}

function prevPage(){
  if(current>0 && current<=6) render(current-1);
}

// ===================================
// ENDING SYSTEM
// ===================================

// ===================================
// ENDING + EMAIL NOTIFICATION
// ===================================

let answerSubmitted = false;

async function showEnding(answer){
  // Hanya izinkan jawaban yang valid.
  if(answer !== "yes" && answer !== "no") return;

  // Cegah pengiriman ganda jika tombol ditekan berulang kali.
  if(answerSubmitted) return;
  answerSubmitted = true;

  // Tampilkan ending langsung agar pengalaman membaca tetap lancar.
  if(answer === "yes"){
    render(7);
  }else{
    render(8);
  }

  // Kirim jawaban dan waktu ke API Vercel.
  try {
    const response = await fetch("/api/answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ answer })
    });

    if(!response.ok){
      const detail = await response.json().catch(() => ({}));
      throw new Error(detail.error || "Gagal mengirim jawaban.");
    }

    console.log("Jawaban berhasil dikirim ke admin.");
  } catch(error) {
    console.error("Notifikasi email gagal dikirim:", error);
    alert("Jawabanmu sudah tercatat di halaman ini, tetapi notifikasi belum berhasil dikirim. Silakan beri tahu admin.");
  }
}

// ===================================
// NO BUTTON
// ===================================

function moveNo(){
  const btn=document.getElementById("noBtn");

  btn.style.position="fixed";

  const maxX=window.innerWidth-btn.offsetWidth-20;
  const maxY=window.innerHeight-btn.offsetHeight-20;

  btn.style.left=Math.max(10,Math.random()*maxX)+"px";
  btn.style.top=Math.max(10,Math.random()*maxY)+"px";
}

// ===================================
// BACKGROUND MUSIC
// ===================================

const music=document.getElementById("bgMusic");
const musicToggle=document.getElementById("musicToggle");

// Coba putar musik langsung saat website dibuka
async function startMusic(){

  try{
    music.muted=false;
    await music.play();

    musicToggle.textContent="SOUND ON";

  }catch(error){

    // Jika autoplay bersuara ditolak browser,
    // coba putar otomatis dalam keadaan mute.

    music.muted=true;

    try{
      await music.play();
      musicToggle.textContent="SOUND OFF";
    }catch(secondError){
      musicToggle.textContent="PLAY MUSIC";
    }
  }
}

// Tombol mute / unmute
async function toggleMusic(){

  if(music.paused){
    try{
      await music.play();
    }catch(error){
      musicToggle.textContent="PLAY MUSIC";
      return;
    }
  }

  music.muted=!music.muted;

  musicToggle.textContent=
    music.muted ? "SOUND OFF" : "SOUND ON";
}

// Perbarui tulisan tombol jika musik selesai
music.addEventListener("ended",()=>{
  musicToggle.textContent=
    music.muted ? "SOUND OFF" : "PLAY MUSIC";
});

// Mulai musik saat halaman selesai dimuat
startMusic();

// ===================================
// RESTART
// ===================================

function restart(){

  const btn=document.getElementById("noBtn");

  btn.style.position="relative";
  btn.style.left="";
  btn.style.top="";

  answerSubmitted = false;
  render(0);
}
