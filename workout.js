var workouts = {
  full: {
    none: ["Jumping Jacks","Bodyweight Squats","Push-ups","Plank","Mountain Climbers"],
    dumbbells: ["DB Goblet Squat","DB Rows","DB Press","DB Deadlift","DB Lunges"],
    band: ["Band Squats","Band Rows","Band Press","Band Pull-aparts","Band Side Steps"]
  },
  arms: {
    none: ["Push-ups","Tricep Dips on Chair","Diamond Push-ups","Arm Circles"],
    dumbbells: ["DB Bicep Curls","DB Tricep Extensions","DB Hammer Curls","DB Kickbacks"],
    band: ["Band Biceps Curl","Band Triceps Pressdown","Band Curl Pulses","Band Overhead Triceps"]
  },
  legs: {
    none: ["Bodyweight Squats","Lunges","Glute Bridges","Wall Sit","Calf Raises"],
    dumbbells: ["DB Lunges","DB Romanian Deadlift","DB Squats","DB Calf Raises"],
    band: ["Band Squats","Band Side Steps","Band Glute Bridges","Band Kickbacks"]
  },
  core: {
    none: ["Plank","Crunches","Bicycle Crunch","Mountain Climbers"],
    dumbbells: ["DB Russian Twists","DB Side Bend","DB Dead Bug (light)","DB Sit-ups (careful)"],
    band: ["Band Pallof Press","Band Dead Bug","Band Woodchop","Band Plank Pulls"]
  }
};


function pickRandom(arr, count){
  var copy = arr.slice();
  var out = [];
  while(out.length < count && copy.length){
    var i = Math.floor(Math.random()*copy.length);
    out.push(copy.splice(i,1)[0]);
  }
  return out;
}


var bodyPart = document.getElementById("bodyPart");
var equipment = document.getElementById("equipment");
var plan = document.getElementById("plan");
document.getElementById("genBtn").addEventListener("click", function(){
  var list = workouts[bodyPart.value][equipment.value];
  var sel = pickRandom(list, 4);                       
  plan.innerHTML = "<h3>Workout Plan</h3><ol>" + sel.map(function(x){
    return "<li>"+x+" — 30–40 sec</li>";
  }).join("") + "</ol>";
});


var secondsInput = document.getElementById("seconds");
var statusEl = document.getElementById("status");
var startBtn = document.getElementById("startBtn");
var pauseBtn = document.getElementById("pauseBtn");
var resetBtn = document.getElementById("resetBtn");

var timer = null;
var remaining = 0;   

function update(){ statusEl.textContent = remaining + "s"; }

startBtn.addEventListener("click", function(){
  if(remaining <= 0){
    remaining = Number(secondsInput.value) || 30;
  }
  clearInterval(timer);
  update();
  timer = setInterval(function(){
    remaining -= 1;
    if(remaining <= 0){
      clearInterval(timer);
      statusEl.textContent = "Done!";
      alert("Time is up! Do the next exercise."); 
    }else{
      update();
    }
  }, 1000);
});

pauseBtn.addEventListener("click", function(){ clearInterval(timer); });
resetBtn.addEventListener("click", function(){
  clearInterval(timer);
  remaining = Number(secondsInput.value) || 30;
  update();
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