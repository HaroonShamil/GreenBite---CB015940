function round(n){ return Math.round(n); }

document.getElementById("calcForm").addEventListener("submit", function(e){
  e.preventDefault();

  var age = Number(document.getElementById("age").value);
  var gender = document.getElementById("gender").value;
  var height = Number(document.getElementById("height").value);
  var weight = Number(document.getElementById("weight").value);
  var activity = Number(document.getElementById("activity").value);
  var err = document.getElementById("err");


  if(!age || !gender || !height || !weight || !activity){
    err.textContent = "Please fill all fields correctly.";
    return;
  }
  err.textContent = "";

  var bmr;
  if(gender === "Male"){
    bmr = 10*weight + 6.25*height - 5*age + 5;
  }else{
    bmr = 10*weight + 6.25*height - 5*age - 161;
  }
  var tdee = bmr * activity;

  var carbsG = (tdee*0.50)/4;
  var protG  = (tdee*0.20)/4;
  var fatG   = (tdee*0.30)/9;

  document.getElementById("bmrOut").textContent = round(bmr);
  document.getElementById("tdeeOut").textContent = round(tdee);
  document.getElementById("carbG").textContent = round(carbsG);
  document.getElementById("protG").textContent = round(protG);
  document.getElementById("fatG").textContent = round(fatG);
  document.getElementById("results").hidden = false;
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