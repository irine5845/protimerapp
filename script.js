/* ===== DARK/LIGHT THEME ===== */
function toggleTheme() {
  document.body.classList.toggle('light-mode');
}

/* ===== STOPWATCH WITH LAPS ===== */
let swInterval = null, swSeconds = 0, lapCount = 0;

function startStopwatch() {
  if(!swInterval){
    swInterval = setInterval(()=>{
      swSeconds++;
      updateStopwatch();
    },1000);
  }
}

function pauseStopwatch() { clearInterval(swInterval); swInterval=null; }

function resetStopwatch() {
  pauseStopwatch();
  swSeconds=0; lapCount=0;
  document.getElementById("laps").innerHTML="";
  updateStopwatch();
}

function lapStopwatch() {
  lapCount++;
  let h=Math.floor(swSeconds/3600), m=Math.floor((swSeconds%3600)/60), s=swSeconds%60;
  let lapTime=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  let div=document.createElement("div");
  div.innerText=`Lap ${lapCount}: ${lapTime}`;
  document.getElementById("laps").prepend(div);
}

function updateStopwatch() {
  let h=Math.floor(swSeconds/3600), m=Math.floor((swSeconds%3600)/60), s=swSeconds%60;
  document.getElementById("stopwatch").innerText=
    `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function exportLaps() {
  let laps=document.getElementById("laps").innerText;
  if(!laps){ alert("No laps to export!"); return; }
  let blob=new Blob([laps],{type:"text/plain"});
  let url=URL.createObjectURL(blob);
  let a=document.createElement("a");
  a.href=url; a.download="laps.txt"; a.click();
  URL.revokeObjectURL(url);
}

/* ===== TIMER WITH CUSTOM SOUND & PROGRESS ===== */
let timerInterval = null, remaining = 0, initialTime = 0;

function startTimer() {
  let mins = parseInt(document.getElementById("minutes").value) || 0;
  let secs = parseInt(document.getElementById("seconds").value) || 0;
  remaining = mins*60 + secs;
  if(remaining<=0) return;
  initialTime = remaining;
  clearInterval(timerInterval); 
  updateTimer();
  updateProgress();

  timerInterval = setInterval(()=>{
    remaining--;
    updateTimer();
    updateProgress();

    if(remaining<=0){
      clearInterval(timerInterval);
      playAlarm();
      if("vibrate" in navigator) navigator.vibrate([500,200,500]);
      alert("⏰ Time's up!");
    }
  },1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  remaining = 0; initialTime = 0;
  updateTimer(); updateProgress();
}

function updateTimer() {
  let m = Math.floor(remaining/60), s = remaining%60;
  document.getElementById("timer").innerText =
    `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function updateProgress() {
  let bar=document.getElementById("progressBar");
  if(initialTime==0){ bar.style.width="0%"; return; }
  let percent = ((initialTime-remaining)/initialTime)*100;
  bar.style.width = percent + "%";
}

function playAlarm() {
  let sound=document.getElementById("alarmSound").value;
  let audio=document.getElementById("alarm");
  if(sound==="beep") audio.src="assets/dog.mp3";
  else if(sound==="bell") audio.src="assets/bell.mp3";
  else audio.src="assets/bird.mp3";
  audio.play();
}
