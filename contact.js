var form = document.getElementById("contactForm");
var status = document.getElementById("status");
form.addEventListener("submit", function(e){
  e.preventDefault();
  var name = document.getElementById("contactFormname").value.trim();
  var email = document.getElementById("contactFormemail").value.trim();
  var msg = document.getElementById("contactFormmsg").value.trim();

  if(name && email && msg){
    status.textContent = "Your message has been received.";
    alert("Your message has been received")
    form.reset();
  }else{
    status.textContent = "Please fill all fields.";
  }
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