
const foods = [

{
id:1,
name:"Kimchi",
category:"Street Food",
area:"Insadong",
price:"₩4,000",
rating:4.8,
image:"kimchi.jpg",
description:"Traditional fermented Korean cabbage with spicy seasoning."
},

{
id:2,
name:"Tteokbokki",
category:"Street Food",
area:"Myeongdong",
price:"₩5,000",
rating:4.9,
image:"tteokboki.jpg",
description:"Spicy rice cakes served in a rich gochujang sauce."
},

{
id:3,
name:"Hotteok",
category:"Dessert",
area:"Insadong",
price:"₩2,500",
rating:4.8,
image:"hotteok.jpg",
description:"Sweet Korean pancake filled with brown sugar and nuts."
},

{
id:4,
name:"Korean BBQ",
category:"BBQ",
area:"Gangnam",
price:"₩25,000",
rating:5.0,
image:"KOREAN BBQ.jpg",
description:"Grilled beef and pork cooked directly at your table."
},

{
id:5,
name:"Samgyeopsal",
category:"BBQ",
area:"Hongdae",
price:"₩18,000",
rating:4.9,
image:"samgyeopsal.jpg",
description:"Thick slices of grilled pork belly."
},

{
id:6,
name:"Bibimbap",
category:"Rice",
area:"Jeonju",
price:"₩10,000",
rating:4.9,
image:"bibimbap.jpg",
description:"Mixed rice with vegetables, beef and spicy sauce."
},

{
id:7,
name:"Kimbap",
category:"Rice",
area:"Hongdae",
price:"₩4,500",
rating:4.7,
image:"kimbap.jpg",
description:"Seaweed rice rolls filled with vegetables and meat."
},

{
id:8,
name:"Jajangmyeon",
category:"Noodles",
area:"Myeongdong",
price:"₩8,000",
rating:4.8,
image:"jjangmyeon.jpg",
description:"Noodles topped with black bean sauce."
},

{
id:9,
name:"Japchae",
category:"Noodles",
area:"Insadong",
price:"₩9,000",
rating:4.8,
image:"japchae.jpg",
description:"Sweet potato glass noodles stir-fried with vegetables."
},

{
id:10,
name:"Naengmyeon",
category:"Noodles",
area:"Gangnam",
price:"₩9,500",
rating:4.7,
image:"naengmyeon.jpg",
description:"Cold buckwheat noodles served in chilled broth."
},

{
id:11,
name:"Kimchi Jjigae",
category:"Soup",
area:"Insadong",
price:"₩8,500",
rating:4.9,
image:"kimchi jjigae.jpg",
description:"Spicy kimchi stew with tofu and pork."
},

{
id:12,
name:"Sundubu Jjigae",
category:"Soup",
area:"Gangnam",
price:"₩9,000",
rating:4.8,
image:"sundu.jpg",
description:"Soft tofu stew served bubbling hot."
},

{
id:13,
name:"Samgyetang",
category:"Soup",
area:"Myeongdong",
price:"₩15,000",
rating:4.8,
image:"samgyetang.jpg",
description:"Chicken soup with ginseng and rice."
},

{
id:14,
name:"Dakgangjeong",
category:"Chicken",
area:"Hongdae",
price:"₩13,000",
rating:4.9,
image:"dakgangjeong.jpg",
description:"Sweet and crispy Korean fried chicken."
},

{
id:15,
name:"Yangnyeom Chicken",
category:"Chicken",
area:"Gangnam",
price:"₩18,000",
rating:5.0,
image:"chicken.jpg",
description:"Spicy and sweet Korean fried chicken."
},

{
id:16,
name:"Bingsu",
category:"Dessert",
area:"Seongsu",
price:"₩10,000",
rating:4.9,
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
description:"Shaved ice dessert topped with fruits and syrup."
},

{
id:17,
name:"Yakgwa",
category:"Dessert",
area:"Insadong",
price:"₩3,000",
rating:4.6,
image:"yakwa.jpg",
description:"Traditional Korean honey cookie."
},

{
id:18,
name:"Dalgona Coffee",
category:"Cafe",
area:"Seongsu",
price:"₩6,000",
rating:4.8,
image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
description:"Whipped coffee served over milk."
},

{
id:19,
name:"Einspanner",
category:"Cafe",
area:"Seongsu",
price:"₩6,500",
rating:4.7,
image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
description:"Coffee topped with rich sweet cream."
},

{
id:20,
name:"Patbingsu",
category:"Dessert",
area:"Myeongdong",
price:"₩11,000",
rating:4.8,
image:"patbingsu.jpg",
description:"Shaved ice topped with red beans."
},

{
id:21,
name:"Odeng",
category:"Street Food",
area:"Myeongdong",
price:"₩2,000",
rating:4.6,
image:"odeng.jpg",
description:"Fish cake skewers served in hot broth."
},

{
id:22,
name:"Mandu",
category:"Street Food",
area:"Hongdae",
price:"₩5,500",
rating:4.7,
image:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800",
description:"Korean dumplings filled with meat and vegetables."
},

{
id:23,
name:"Bossam",
category:"BBQ",
area:"Insadong",
price:"₩20,000",
rating:4.8,
image:"bossam.jpg",
description:"Boiled pork served with kimchi."
},

{
id:24,
name:"Galbi",
category:"BBQ",
area:"Gangnam",
price:"₩28,000",
rating:5.0,
image:"galbi.jpg",
description:"Premium marinated grilled beef ribs."
},

{
id:25,
name:"Ramyeon",
category:"Noodles",
area:"Hongdae",
price:"₩4,000",
rating:4.7,
image:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800",
description:"Popular Korean instant noodle dish."
}

];

/* ==========================
   LOCAL STORAGE
========================== */

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

let planner =
JSON.parse(localStorage.getItem("planner")) || [];

function saveFavorites(){
localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);
}

function savePlanner(){
localStorage.setItem(
"planner",
JSON.stringify(planner)
);
}

/* ==========================
   NAVIGATION SYSTEM
========================== */

const pages =
document.querySelectorAll(".page");

const navButtons =
document.querySelectorAll(".nav-btn");

navButtons.forEach(button=>{

button.addEventListener("click",()=>{

navButtons.forEach(btn=>{
btn.classList.remove("active");
});

button.classList.add("active");

const page =
button.dataset.page;

pages.forEach(section=>{
section.classList.remove("active-page");
});

document
.getElementById(page)
.classList.add("active-page");

window.scrollTo({
top:0,
behavior:"smooth"
});

});

});

/* ==========================
   DARK MODE
========================== */

const themeToggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark");

themeToggle.innerHTML =
'<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem(
"theme",
"dark"
);

themeToggle.innerHTML =
'<i class="fa-solid fa-sun"></i>';

}else{

localStorage.setItem(
"theme",
"light"
);

themeToggle.innerHTML =
'<i class="fa-solid fa-moon"></i>';

}

});

/* ==========================
   GLOBAL VARIABLES
========================== */

let currentFood = null;

/* ==========================
   FOOD CARD TEMPLATE
========================== */

function createFoodCard(food){

return `

<div class="food-card"
onclick="openFoodModal(${food.id})">

<img
src="${food.image}"
alt="${food.name}">

<div class="food-info">

<h3>${food.name}</h3>

<p class="food-price">
${food.price}
</p>

<p class="food-rating">
⭐ ${food.rating}
</p>

<p>
${food.area}
</p>

</div>

</div>

`;

}

/* ==========================
   HELPER FUNCTIONS
========================== */

function getFoodById(id){

return foods.find(food =>
food.id === id
);

}

function formatNumber(num){

return Number(num).toLocaleString();

}

console.log(
"K-Food Explorer Loaded Successfully"
);


const popularFoodsContainer =
document.getElementById("popularFoods");

const exploreFoodsContainer =
document.getElementById("exploreFoods");

const favoriteFoodsContainer =
document.getElementById("favoriteFoods");

const searchInput =
document.getElementById("searchInput");

const categoryFilter =
document.getElementById("categoryFilter");

const areaFilter =
document.getElementById("areaFilter");

const showAllFoodsBtn =
document.getElementById("showAllFoodsBtn");

/* ==========================
   MODAL ELEMENTS
========================== */

const foodModal =
document.getElementById("foodModal");

const modalTitle =
document.getElementById("modalTitle");

const modalImage =
document.getElementById("modalImage");

const modalDescription =
document.getElementById("modalDescription");

const modalPrice =
document.getElementById("modalPrice");

const modalRating =
document.getElementById("modalRating");

const modalArea =
document.getElementById("modalArea");

const favoriteBtn =
document.getElementById("favoriteBtn");

const closeModalBtn =
document.querySelector(".close-modal");

/* ==========================
   RENDER POPULAR FOODS
========================== */

function renderPopularFoods(){

    if(!popularFoodsContainer) return;

    const popularFoods =
    [...foods]
    .sort((a,b)=>b.rating-a.rating)
    .slice(0,8);

    popularFoodsContainer.innerHTML =
    popularFoods
    .map(food => createFoodCard(food))
    .join("");

}

/* ==========================
   RENDER EXPLORE FOODS
========================== */

function renderExploreFoods(foodArray = foods){

    if(!exploreFoodsContainer) return;

    if(foodArray.length === 0){

        exploreFoodsContainer.innerHTML = `
        <div style="
        text-align:center;
        padding:30px;
        width:100%;
        ">
        <h3>No foods found 🍜</h3>
        </div>
        `;

        return;
    }

    exploreFoodsContainer.innerHTML =
    foodArray
    .map(food => createFoodCard(food))
    .join("");

}

/* ==========================
   SEARCH FUNCTION
========================== */

function searchFoods(keyword){

    const term =
    keyword.toLowerCase().trim();

    return foods.filter(food =>

        food.name
        .toLowerCase()
        .includes(term)

        ||

        food.category
        .toLowerCase()
        .includes(term)

        ||

        food.area
        .toLowerCase()
        .includes(term)

        ||

        food.description
        .toLowerCase()
        .includes(term)

    );

}

/* ==========================
   SEARCH INPUT
========================== */

if(searchInput){

    searchInput.addEventListener(
        "input",
        ()=>{

            const keyword =
            searchInput.value;

            if(keyword.trim() === ""){

                renderExploreFoods(foods);

                return;
            }

            const results =
            searchFoods(keyword);

            renderExploreFoods(results);

        }
    );

}

/* ==========================
   FILTER SYSTEM
========================== */

function applyFilters(){

    let filteredFoods =
    [...foods];

    const selectedCategory =
    categoryFilter ?
    categoryFilter.value :
    "";

    const selectedArea =
    areaFilter ?
    areaFilter.value :
    "";

    if(selectedCategory){

        filteredFoods =
        filteredFoods.filter(
            food =>
            food.category === selectedCategory
        );

    }

    if(selectedArea){

        filteredFoods =
        filteredFoods.filter(
            food =>
            food.area === selectedArea
        );

    }

    renderExploreFoods(filteredFoods);

}

if(categoryFilter){

    categoryFilter.addEventListener(
        "change",
        applyFilters
    );

}

if(areaFilter){

    areaFilter.addEventListener(
        "change",
        applyFilters
    );

}

/* ==========================
   CATEGORY CARDS
========================== */

document
.querySelectorAll(".category-card")
.forEach(card => {

    card.addEventListener(
        "click",
        ()=>{

            const category =
            card.dataset.category;

            document
            .querySelector(
                '[data-page="explore"]'
            )
            .click();

            if(categoryFilter){

                categoryFilter.value =
                category;

            }

            if(areaFilter){

                areaFilter.value = "";

            }

            applyFilters();

        }
    );

});

/* ==========================
   AREA CARDS
========================== */

document
.querySelectorAll(".area-card")
.forEach(card => {

    card.addEventListener(
        "click",
        ()=>{

            const area =
            card.dataset.area;

            document
            .querySelector(
                '[data-page="explore"]'
            )
            .click();

            if(areaFilter){

                areaFilter.value =
                area;

            }

            if(categoryFilter){

                categoryFilter.value = "";

            }

            applyFilters();

        }
    );

});

/* ==========================
   VIEW ALL FOODS
========================== */

if(showAllFoodsBtn){

    showAllFoodsBtn.addEventListener(
        "click",
        ()=>{

            document
            .querySelector(
                '[data-page="explore"]'
            )
            .click();

            resetFilters();

        }
    );

}

/* ==========================
   FOOD MODAL
========================== */

window.openFoodModal = function(foodId){

    const food =
    getFoodById(foodId);

    if(!food) return;

    currentFood = food;

    modalTitle.textContent =
    food.name;

    modalImage.src =
    food.image;

    modalImage.alt =
    food.name;

    modalDescription.textContent =
    food.description;

    modalPrice.textContent =
    `💰 ${food.price}`;

    modalRating.textContent =
    `⭐ ${food.rating}`;

    modalArea.textContent =
    `📍 ${food.area}`;

    updateFavoriteButton();

    foodModal.style.display =
    "flex";

};

/* ==========================
   CLOSE MODAL
========================== */

if(closeModalBtn){

    closeModalBtn.addEventListener(
        "click",
        ()=>{

            foodModal.style.display =
            "none";

        }
    );

}

window.addEventListener(
    "click",
    (event)=>{

        if(event.target === foodModal){

            foodModal.style.display =
            "none";

        }

    }
);

/* ==========================
   FAVORITES
========================== */

function updateFavoriteButton(){

    if(!currentFood) return;

    const exists =
    favorites.some(
        food =>
        food.id === currentFood.id
    );

    favoriteBtn.textContent =
    exists
    ? "❤️ Remove Favorite"
    : "🤍 Save Favorite";

}

favoriteBtn.addEventListener(
    "click",
    ()=>{

        if(!currentFood) return;

        const exists =
        favorites.some(
            food =>
            food.id === currentFood.id
        );

        if(exists){

            favorites =
            favorites.filter(
                food =>
                food.id !== currentFood.id
            );

        }else{

            favorites.push(currentFood);

        }

        saveFavorites();

        updateFavoriteButton();

        renderFavorites();

        if(typeof updateDashboard === "function"){
            updateDashboard();
        }

        if(typeof checkAchievements === "function"){
            checkAchievements();
        }

    }
);

/* ==========================
   RENDER FAVORITES
========================== */

function renderFavorites(){

    if(!favoriteFoodsContainer) return;

    if(favorites.length === 0){

        favoriteFoodsContainer.innerHTML = `
        <div style="
        width:100%;
        text-align:center;
        padding:30px;
        ">
        <h3>No favorite foods yet ❤️</h3>
        </div>
        `;

        return;
    }

    favoriteFoodsContainer.innerHTML =
    favorites
    .map(food => createFoodCard(food))
    .join("");

}

/* ==========================
   RESET FILTERS
========================== */

function resetFilters(){

    if(categoryFilter){

        categoryFilter.value = "";

    }

    if(areaFilter){

        areaFilter.value = "";

    }

    renderExploreFoods(foods);

}

/* ==========================
   QUICK FILTER HELPERS
========================== */

function filterFoodsByArea(area){

    const results =
    foods.filter(
        food =>
        food.area === area
    );

    renderExploreFoods(results);

}

function filterFoodsByCategory(category){

    const results =
    foods.filter(
        food =>
        food.category === category
    );

    renderExploreFoods(results);

}

/* ==========================
   INITIAL LOAD
========================== */

renderPopularFoods();

renderExploreFoods();

renderFavorites();



const plannerInput =
document.getElementById("plannerInput");

const addPlanBtn =
document.getElementById("addPlanBtn");

const plannerList =
document.getElementById("plannerList");

/* ==========================
   DASHBOARD ELEMENTS
========================== */

const favoriteCountEl =
document.getElementById("favoriteCount");

const tripCountEl =
document.getElementById("tripCount");

const badgeCountEl =
document.getElementById("badgeCount");

const badgeContainer =
document.getElementById("badgeContainer");

/* ==========================
   ACHIEVEMENTS
========================== */

let badges =
JSON.parse(
localStorage.getItem("badges")
) || [];

function saveBadges(){

localStorage.setItem(
"badges",
JSON.stringify(badges)
);

}

function unlockBadge(name){

if(!badges.includes(name)){

badges.push(name);

saveBadges();

renderBadges();

updateDashboard();

}

}

function checkAchievements(){

if(favorites.length >= 1){
unlockBadge("🍜 First Favorite");
}

if(favorites.length >= 5){
unlockBadge("⭐ Food Explorer");
}

if(favorites.length >= 10){
unlockBadge("🏆 Korean Food Master");
}

if(planner.length >= 3){
unlockBadge("🗺️ Trip Planner");
}

if(planner.length >= 5){
unlockBadge("✈️ Food Traveler");
}

}

/* ==========================
   RENDER BADGES
========================== */

function renderBadges(){

if(!badgeContainer) return;

if(badges.length === 0){

badgeContainer.innerHTML = `
<div class="badge">
Start exploring foods!
</div>
`;

return;

}

badgeContainer.innerHTML =
badges.map(badge =>

`<div class="badge">${badge}</div>`

).join("");

}

/* ==========================
   TRIP PLANNER
========================== */

function savePlannerList(){

localStorage.setItem(
"planner",
JSON.stringify(planner)
);

}

function addDestination(){

const destination =
plannerInput.value.trim();

if(destination === "") return;

planner.push(destination);

savePlannerList();

plannerInput.value = "";

renderPlanner();

updateDashboard();

checkAchievements();

}

if(addPlanBtn){

addPlanBtn.addEventListener(
"click",
addDestination
);

}

if(plannerInput){

plannerInput.addEventListener(
"keypress",
(e)=>{

if(e.key === "Enter"){

addDestination();

}

}
);

}

/* ==========================
   REMOVE DESTINATION
========================== */

function removeDestination(index){

planner.splice(index,1);

savePlannerList();

renderPlanner();

updateDashboard();

}

function renderPlanner(){

if(!plannerList) return;

if(planner.length === 0){

plannerList.innerHTML = `
<li>No food destinations yet.</li>
`;

return;

}

plannerList.innerHTML = "";

planner.forEach((item,index)=>{

plannerList.innerHTML += `

<li>

${item}

<button
onclick="removeDestination(${index})"
style="
float:right;
border:none;
background:red;
color:white;
padding:4px 8px;
border-radius:5px;
cursor:pointer;
">

X

</button>

</li>

`;

});

}

window.removeDestination =
removeDestination;

/* ==========================
   DASHBOARD
========================== */

function updateDashboard(){

if(favoriteCountEl){

favoriteCountEl.textContent =
favorites.length;

}

if(tripCountEl){

tripCountEl.textContent =
planner.length;

}

if(badgeCountEl){

badgeCountEl.textContent =
badges.length;

}

}

/* ==========================
   QUIZ SYSTEM
========================== */

const quizOptions =
document.querySelectorAll(".quiz-option");

const quizResult =
document.getElementById("quizResult");

quizOptions.forEach(option=>{

option.addEventListener(
"click",
()=>{

const answer =
option.dataset.answer;

let recommendation = "";

switch(answer){

case "spicy":

recommendation =
"🌶 We recommend Tteokbokki, Kimchi Jjigae, and Yangnyeom Chicken!";

break;

case "sweet":

recommendation =
"🍯 Try Hotteok, Bingsu, and Patbingsu!";

break;

case "savory":

recommendation =
"🍖 Enjoy Korean BBQ, Galbi, and Samgyeopsal!";

break;

case "light":

recommendation =
"🥗 Try Bibimbap, Kimbap, and Naengmyeon!";

break;

default:

recommendation =
"🍜 Explore Korean food!";
}

quizResult.innerHTML = `

<div style="
margin-top:15px;
padding:15px;
background:#f5f5f5;
border-radius:12px;
font-weight:600;
">

${recommendation}

</div>

`;

unlockBadge("🎯 Quiz Master");

}
);

});

/* ==========================
   SPEECH SYNTHESIS
========================== */

function speakPhrase(text){

const speech =
new SpeechSynthesisUtterance();

speech.text = text;

speech.lang = "ko-KR";

speech.rate = 0.9;

speech.pitch = 1;

window.speechSynthesis.speak(
speech
);

}

window.speakPhrase =
speakPhrase;

/* ==========================
   FOOD STATISTICS
========================== */

function getTopRatedFoods(){

return foods
.sort((a,b)=>b.rating-a.rating)
.slice(0,5);

}

function getFoodsByCategory(category){

return foods.filter(food =>
food.category === category
);

}

function getFoodsByArea(area){

return foods.filter(food =>
food.area === area
);

}

/* ==========================
   SEARCH POPULARITY
========================== */

let appStats =
JSON.parse(
localStorage.getItem("appStats")
) || {

foodViews:0,
favoritesAdded:0

};

function saveStats(){

localStorage.setItem(
"appStats",
JSON.stringify(appStats)
);

}

const originalOpenFoodModal =
window.openFoodModal;

window.openFoodModal =
function(foodId){

appStats.foodViews++;

saveStats();

originalOpenFoodModal(foodId);

};

/* ==========================
   FAVORITES TRACKER
========================== */

const originalFavoriteBtnHandler =
favoriteBtn.onclick;

favoriteBtn.addEventListener(
"click",
()=>{

appStats.favoritesAdded++;

saveStats();

}
);

/* ==========================
   WELCOME MESSAGE
========================== */

window.addEventListener(
"load",
()=>{

console.log(
"🇰🇷 Welcome to K-Food Explorer"
);

}
);

/* ==========================
   INITIALIZATION
========================== */

renderPlanner();

renderBadges();

updateDashboard();

checkAchievements();