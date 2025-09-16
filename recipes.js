var data = [
  {id:1,title:"Veggie Omelette",category:"breakfast",img:"Images/veg omlette.png",desc:"Protein-rich breakfast.",
   ingredients:["2 eggs","1/4 cup capsicum","2 tbsp onion","1 tsp oil","Salt & pepper"],
   steps:["Beat eggs.","Sauté veg.","Pour eggs and cook.","Fold and serve."],
   nutrition:{Calories:"250 kcal",Protein:"14 g",Carbs:"6 g",Fat:"18 g"}},

  {id:2,title:"Chicken Salad Bowl",category:"lunch",img:"Images/chick salad.png",desc:"Light salad with grilled chicken.",
   ingredients:["100 g chicken","Lettuce","Tomatoes","1/4 avocado","1 tbsp olive oil","Lemon, salt"],
   steps:["Chop veggies.","Slice chicken.","Mix and dress.","Season."],
   nutrition:{Calories:"320 kcal",Protein:"28 g",Carbs:"10 g",Fat:"18 g"}},

  {id:3,title:"One-Pan Veg Pasta",category:"dinner",img:"Images/veg pasta.png",desc:"Easy veggie pasta.",
   ingredients:["80 g pasta","Mixed veg","1 clove garlic","1 tsp oil","Salt & pepper"],
   steps:["Boil pasta.","Sauté veg.","Combine and season.","Serve."],
   nutrition:{Calories:"420 kcal",Protein:"12 g",Carbs:"70 g",Fat:"10 g"}},

  {id:4,title:"Berry Yogurt Cup",category:"snack",img:"Images/yogurt.png",desc:"Quick sweet snack.",
   ingredients:["1/2 cup yogurt","1/3 cup berries","1 tsp honey"],
   steps:["Layer yogurt.","Top with berries.","Drizzle honey."],
   nutrition:{Calories:"150 kcal",Protein:"7 g",Carbs:"22 g",Fat:"2 g"}},

  {id:5,title:"Tofu Stir-fry",category:"dinner",img:"Images/stir fry.png",desc:"Simple tofu + veg.",
   ingredients:["150 g tofu","Mixed veg","1 tsp soy sauce","1 tsp oil"],
   steps:["Pan-fry tofu.","Add veg.","Season.","Serve with rice."],
   nutrition:{Calories:"350 kcal",Protein:"20 g",Carbs:"30 g",Fat:"16 g"}},

  {id:6,title:"Peanut Butter Oats",category:"breakfast",img:"Images/peanut butter.png",desc:"Hearty breakfast bowl.",
   ingredients:["1/2 cup oats","1 cup milk/water","1 tbsp peanut butter","Banana slices"],
   steps:["Cook oats.","Stir PB.","Top banana.","Enjoy."],
   nutrition:{Calories:"380 kcal",Protein:"13 g",Carbs:"55 g",Fat:"12 g"}}
];

var grid = document.getElementById("grid");

function render(list){
  grid.innerHTML = "";
  list.forEach(function(r){
    var card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML =
      '<img src="'+r.img+'" alt="'+r.title+'">'+
      "<h3>"+r.title+"</h3>"+
      "<p>"+r.desc+"</p>"+
      '<button data-id="'+r.id+'">View</button>';
    grid.appendChild(card);
  });
}

render(data); 

var searchEl = document.getElementById("search");
var catEl = document.getElementById("category");
document.getElementById("clearBtn").addEventListener("click", function(){
  searchEl.value=""; catEl.value="all"; apply();
});
searchEl.addEventListener("input", apply);
catEl.addEventListener("change", apply);

function apply(){
  var term = searchEl.value.toLowerCase().trim();
  var cat = catEl.value;
  var out = data.filter(function(r){
    var okName = r.title.toLowerCase().includes(term);
    var okCat = (cat==="all") ? true : r.category===cat;
    return okName && okCat;
  });
  render(out);
}


var backdrop = document.getElementById("backdrop");
var closeBtn = document.getElementById("closeBtn");
var mTitle = document.getElementById("mTitle");
var mImg = document.getElementById("mImg");
var mDesc = document.getElementById("mDesc");
var mIngredients = document.getElementById("mIngredients");
var mSteps = document.getElementById("mSteps");
var mNutrition = document.getElementById("mNutrition");

grid.addEventListener("click", function(e){
  var btn = e.target.closest("button[data-id]");
  if(!btn) return;
  var id = Number(btn.getAttribute("data-id"));
  var r = data.find(function(x){ return x.id===id; });
  if(!r) return;

  mTitle.textContent = r.title;
  mImg.src = r.img;
  mImg.alt = r.title;
  mDesc.textContent = r.desc;
  mIngredients.innerHTML = r.ingredients.map(function(i){ return "<li>"+i+"</li>"; }).join("");
  mSteps.innerHTML = r.steps.map(function(s){ return "<li>"+s+"</li>"; }).join("");
  mNutrition.innerHTML = Object.keys(r.nutrition).map(function(k){
    return '<tr><td style="border:1px solid var(--green);padding:6px;">'+k+
           '</td><td style="border:1px solid var(--green);padding:6px;">'+r.nutrition[k]+'</td></tr>';
  }).join("");

  backdrop.style.display = "block"; 
});
closeBtn.addEventListener("click", function(){ backdrop.style.display="none"; });
backdrop.addEventListener("click", function(e){ if(e.target===backdrop){ backdrop.style.display="none"; }});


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