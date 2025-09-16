var quotes = [
  "Small steps become strong habits.",
  "Eat real food, not too much, mostly plants.",
  "Move daily, sleep deeply, stress less.",
  "Your future self starts with today’s choices."
];

var quoteEl = document.getElementById("homeQuote");
var i = 0;
function showQuote(){
  quoteEl.textContent = quotes[i];
  i = (i + 1) % quotes.length;
}
showQuote();   
setInterval(showQuote, 3000); 

var tips = [
  "Drink a glass of water after you wake up.",
  "Add one fruit to your breakfast.",
  "Take a 10-minute walk after lunch.",
  "Do 5 minutes of deep breathing before bed.",
  "Swap sugary drinks for water today."
];

var dayIndex = new Date().getDate() % tips.length;
document.getElementById("tip").textContent = tips[dayIndex];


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