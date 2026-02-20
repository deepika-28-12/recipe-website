 const params = new URLSearchParams(window.location.search);
const country = params.get('country');

const pageTitle = document.getElementById('page-title');
const backButton = document.getElementById('back-button');
const recipeList = document.getElementById('recipe-list');

pageTitle.textContent = `${country} Recipes`;

backButton.addEventListener('click', () => {
  window.location.href = 'index.html';
});

const allRecipes = {
  Indian: [
    { id: "biryani", name: "Biryani", image: "images/indian/biryani.jpg" },
    { id: "masala-dosa", name: "Masala Dosa", image: "images/indian/masala dosa.jpg" },
    {id:"butter-chicken",name:"Butter chicken",image:"images/indian/butter-chicken.jpg"},
    {id:"chole-Bhature",name:"Chole Bhathure",image:"images/indian/Chole Bhature.jpg"},
    {id:"Dal Makhani",name:"Dal Makhani",image:"images/indian/Dal Makhani.jpg"},
    {id:"Gulab Jamun",name:"Gulab Jamun",image:"images/indian/Gulab Jamun.jpg"},
    {id:"Idli",name:"Idli",image:"images/indian/idli.jpg"},
    {id:"panneer tikka",name:"panneer tikka",image:"images/indian/panneer tikka.jpg"},
    {id:"Rogan Josh",name:"Rogan Josh",image:"images/indian/Rogan Josh.jpg"},
    {id:"samosa",name:"Samosa",image:"images/indian/samosa.jpg"}
  ],
  Chinese: [
    { id: "kung-pao-chicken", name: "Kung Pao Chicken", image: "images/chinese/Kung Pao Chicken.jpg" },
    {id:"Chow Mein",name:"Chow Mein",image:"images/chinese/Chow Mein.jpg"},
    {id:"Dim Sum",name:"Dim Sum",image:"images/chinese/Dim Sum.webp"},
    {id:"Egg Foo Young",name:"Egg Foo Young",image:"images/chinese/Egg Foo Young.webp"},
    {id:"Fried Rice",name:"Fried Rice",image:"images/chinese/Fried Rice.webp"},
    {id:"Hot and Sour Soup",name:"Hot and Sour Soup",image:"images/chinese/Hot and Sour Soup.jpg"},
    {id:"Mapo Tofu",name:"Mapo Tofu",image:"images/chinese/Mapo Tofu.webp"},
    {id:"Peking Duck",name:"Peking Duck",image:"images/chinese/Peking Duck.jpg"},
    {id:"Spring Rolls",name:"Spring Rolls",image:"images/chinese/Spring Rolls.jpg"},
    {id:"Sweet and Sour Pork",name:"Sweet and Sour Pork",image:"images/chinese/Sweet and Sour Pork.jpg"}
  ],
  Japanese: [
    { id: "sushi", name: "Sushi", image: "images/japanese/Sushi.jpg" },
    {id:"Katsu Curry",name:"Katsu Curry",image:"images/japanese/Katsu Curry.jpg"},
    {id:"Miso Soup",name:"Miso Soup",image:"images/japanese/Miso Soup.webp"},
    {id:"Okonomiyaki",name:"Okonomiyaki",image:"images/japanese/Okonomiyaki.jpg"},
    {id:"Onigiri",name:"Onigiri",image:"images/japanese/Onigiri.webp"},
    {id:"Ramen",name:"Ramen",image:"images/japanese/Ramen.jpg"},
    {id:"Sashimi",name:"Sashimi",image:"images/japanese/Sashimi.jpg"},
    {id:"Takoyaki",name:"Takoyaki",image:"images/japanese/Takoyaki.jpeg"},
    {id:"Tempura",name:"Tempura",image:"images/japanese/Tempura.jpg"},
    {id:"Udon",name:"Udon",image:"images/japanese/Udon.jpg"}

  ],
  Korean: [
    { id: "bibimbap", name: "Bibimbap", image: "images/korian/Bibimbap.jpg" },
    {id:"Bulgogi",name:"Bulgogi",image:"images/korian/Bulgogi.jpg"},
    {id:"Galbi",name:"Galbi",image:"images/korian/Galbi.jpg"},
    {id:"Haemul Pajeon",name:"Haemul Pajeon",image:"images/korian/Haemul Pajeon.jpg"},
    {id:"Japchae",name:"Japchae",image:"images/korian/Japchae.jpg"},
    {id:"Kimbap",name:"Kimbap",image:"images/korian/Kimbap.jpg"},
    {id:"Kimchi",name:"Kimchi",image:"images/korian/Kimchi.jpg"},
    {id:"Samgyeopsal",name:"Samgyeopsal",image:"images/korian/Samgyeopsal.jpg"},
    {id:"Sundubu Jjigae",name:"Sundubu Jjigae",image:"images/korian/Sundubu Jjigae.jpg"},
    {id:"Tteokbokki",name:"Tteokbokki",image:"images/korian/Tteokbokki.jpg"}
     
  ],
  American: [
    { id: "burger", name: "Burger", image: "images/american/Cheeseburger.jpg" },
    {id:"Apple Pie",name:"Apple Pie",image:"images/american/Apple Pie.jpg"},
    {id:"BBQ Ribs",name:"BBQ Ribs",image:"images/american/BBQ Ribs.webp"},
    {id:"Buffalo Wings",name:"Buffalo Wings",image:"images/american/Buffalo Wings.avif"},
    {id:"Caesar Salad",name:"Caesar Salad",image:"images/american/Caesar Salad.webp"},
    {id:"Clam Chowder",name:"Clam Chowder",image:"images/american/Clam Chowder.jpg"},
    {id:"Hot Dog",name:"Hot Dog",image:"images/american/Hot Dog.jpg"},
    {id:"Jambalaya",name:"Jambalaya",image:"images/american/Jambalaya.jpg"},
    {id:"Mac and Cheese",name:"Mac and Cheese",image:"images/american/Mac and Cheese.jpg"},
    {id:"Pancakes",name:"Pancakes",image:"images/american/Pancakes.jpg"}
     
  ],
  African: [
    { id: "jollof-rice", name: "Jollof Rice", image: "images/african/Jollof Rice.webp" },
    {id:"Biltong",name:"Biltong",image:"images/african/Biltong.jpg"},
    {id:"Bobotie",name:"Bobotie",image:"images/african/Bobotie.jpg"},
    {id:"Bunny Chow",name:"Bunny Chow",image:"images/african/Bunny Chow.jpg"},
    {id:"Fufu",name:"Fufu",image:"images/african/Fufu.jpg"},
    {id:"Injera",name:"Injera",image:"images/african/Injera.jpg"},
    {id:"Koshari",name:"Koshari",image:"images/african/Koshari.jpg"},
    {id:"Pap",name:"Pap",image:"images/african/Pap.jpg"},
    {id:"Suya",name:"Suya",image:"images/african/Suya.jpg"},
    {id:"Tagine",name:"Tagine",image:"images/african/Tagine.jpg"} 
  ],
  European: [
    { id: "paella", name: "Paella", image: "images/europian/Paella.jpg" },
    {id:"Borscht",name:"Borscht",image:"images/europian/Borscht.jpg"},
    {id:"Bratwurst",name:"Bratwurst",image:"images/europian/Bratwurst.avif"},
    {id:"Croissant",name:"Croissant",image:"images/europian/Croissant.avif"},
    {id:"Fish and Chips",name:"Fish and Chips",image:"images/europian/Fish and Chips.webp"},
    {id:"Goulash",name:"Goulash",image:"images/europian/Goulash.jpg"},
    {id:"Pizza Margherita",name:"Pizza Margherita",image:"images/europian/Pizza Margherita.jpg"},
    {id:"Ratatouille",name:"Ratatouille",image:"images/europian/Ratatouille.jpg"},
    {id:"Shepherd’s Pie",name:"Shepherd’s Pie",image:"images/europian/Shepherd’s Pie.jpg"},
    {id:"Tiramisu",name:"Tiramisu",image:"images/europian/Tiramisu.jpg"} 
  ],
};

const recipes = allRecipes[country];

if (!recipes || recipes.length === 0) {
  recipeList.textContent = "No recipes found for this country.";
} else {
  recipes.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}" />
      <h3>${recipe.name}</h3>
    `;
    card.addEventListener('click', () => {
      window.location.href = `recipe-details.html?country=${encodeURIComponent(country)}&recipe=${encodeURIComponent(recipe.id)}`;
    });
    recipeList.appendChild(card);
  });
}
document.getElementById("search-bar").addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const cards = document.querySelectorAll(".recipe-card");

  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    if (title.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
