var circle = document.getElementById("circle");
var breathText = document.getElementById("breathText");
var phase = 0; 

function breathe(){
  if(phase === 0){ 
    circle.style.transform = "scale(1.5)";
    breathText.textContent = "Inhale...";
    phase = 1;
  }else if(phase === 1){ 
    breathText.textContent = "Hold...";
    phase = 2;
  }else{ 
    circle.style.transform = "scale(1)";
    breathText.textContent = "Exhale...";
    phase = 0;
  }
}
setInterval(breathe, 4000); 


var timerDisplay = document.getElementById("timerDisplay");
var timer = null;
var remaining = 0;

document.getElementById("startTimer").addEventListener("click", function(){
  var minutes = Number(document.getElementById("minutes").value);
  remaining = minutes * 60;
  updateTimer();
  clearInterval(timer);
  timer = setInterval(function(){
    remaining--;
    updateTimer();
    if(remaining <= 0){
      clearInterval(timer);
      timerDisplay.textContent = "Done!";
      incrementSessions();
    }
  }, 1000);
});

document.getElementById("stopTimer").addEventListener("click", function(){
  clearInterval(timer);
});

function updateTimer(){
  var m = Math.floor(remaining/60);
  var s = remaining % 60;
  timerDisplay.textContent =
    String(m).padStart(2,"0") + ":" + String(s).padStart(2,"0");
}


var rainSound = document.getElementById("rainSound");
var waveSound = document.getElementById("waveSound");

document.getElementById("playRain").addEventListener("click", function(){
  if(rainSound.paused){ rainSound.play(); } else { rainSound.pause(); }
});

document.getElementById("playWaves").addEventListener("click", function(){
  if(waveSound.paused){ waveSound.play(); } else { waveSound.pause(); }
});


var sessionCount = localStorage.getItem("sessions") || 0;
document.getElementById("sessions").textContent = sessionCount;

function incrementSessions(){
  sessionCount++;
  localStorage.setItem("sessions", sessionCount);
  document.getElementById("sessions").textContent = sessionCount;
}

document.getElementById("resetSessions").addEventListener("click", function(){
  sessionCount = 0;
  localStorage.setItem("sessions", sessionCount);
  document.getElementById("sessions").textContent = sessionCount;
});


var form = document.getElementById("newsletter");
var msg = document.getElementById("msg");

form.addEventListener("submit", function(e){
  e.preventDefault();

  var email = document.getElementById("email").value.trim();
  if(email){
    localStorage.setItem("gb_email", email); 
    msg.textContent = "Thanks! You're subscribed.";
    form.reset();
  }else{
    msg.textContent = "Please enter a valid email.";
  }
});