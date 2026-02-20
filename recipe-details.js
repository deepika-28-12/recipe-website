const paramsDetails = new URLSearchParams(window.location.search);
const countryDetails = paramsDetails.get('country');
const recipeId = paramsDetails.get('recipe');

const backButton = document.getElementById('back-button');
const recipeTitle = document.getElementById('recipe-title');
const recipeImage = document.getElementById('recipe-image');
const ingredientsList = document.getElementById('ingredients-list');
const preparationSteps = document.getElementById('preparation-steps');

backButton.addEventListener('click', () => {
  window.location.href = `recipes.html?country=${encodeURIComponent(countryDetails)}`;
});

const allRecipeDetails = {
  Indian: {
    "biryani": {
      name: "Biryani",
      image: "images/indian/biryani.jpg",
      ingredients: [
        "Basmati rice (2 cups) - cal(420)",
        "Chicken (500g) - cal(825)",
        "Yogurt (1 cup) - cal(154)",
        "Onions (2, sliced) - cal(88)",
        "Tomatoes (2, chopped) - cal(44)",
        "Ginger garlic paste (2 tbsp) - cal(60)",
        "Turmeric powder (1 tsp) - cal(8)",
        "Red chili powder (2 tsp) - cal(12)",
        "Garam masala (1 tsp) - cal(10)",
        "Salt to taste - cal(0)",
        "Fresh coriander leaves - cal(2)",
        "Ghee or oil (2 tbsp) - cal(240)",
        "Saffron soaked in warm milk - cal(20)",
        "total Calories : cal(1883)"

      ],
      preparation: [
        "Wash and soak rice for 30 minutes.",
        "Fry onions until golden brown.",
        "Cook chicken with yogurt, spices, and tomatoes.",
        "Parboil rice and layer it with chicken in a pot.",
        "Add fried onions, coriander, and saffron milk on top.",
        "Cook on low heat (dum) for 25-30 minutes.",
        "Serve hot with raita."
      ]
    },
    "masala-dosa": {
      name: "Masala Dosa",
      image: "images/indian/masala dosa.jpg",
      ingredients: [
        "2 cups rice",
        "1 cup urad dal (black gram)",
        "1/2 tsp fenugreek seeds",
        "2 boiled potatoes",
        "1 onion, chopped",
        "1 green chili, chopped",
        "1/2 tsp mustard seeds",
        "1/2 tsp turmeric powder",
        "Salt to taste",
        "Oil for cooking",
        "Coriander leaves"
      ],
      preparation: [
        "Soak rice, urad dal and fenugreek seeds overnight and grind into batter.",
        "Ferment the batter for 8-12 hours.",
        "For filling: sauté mustard seeds, onions, chilies, turmeric, and boiled potatoes.",
        "Make thin crepes with the batter on a hot pan.",
        "Place potato filling inside and fold the dosa.",
        "Serve hot with coconut chutney and sambar."
      ]
    },
    "butter-chicken": {
      name: "butter chicken",
      image: "images/indian/butter-chicken.jpg",
      ingredients: [
        "For Marination:",
        "500g boneless chicken",
        "½ cup yogurt",
        "1 tbsp lemon juice",
        "1½ tsp red chili powder",
        "1 tsp turmeric",
        "1 tsp garam masala",
        "1 tbsp ginger-garlic paste",
        "Salt",
        "For Gravy:",
        "2 tbsp butter + 1 tbsp oil",
        "1 chopped onion",
        "2 pureed tomatoes",
        "1 tbsp ginger-garlic paste",
        "Spices: red chili, coriander, cumin, garam masala (1 tsp each)",
        "½ cup fresh cream",
        "¼ cup cashew paste",
        "Salt, sugar (optional), coriander leaves"
      ],
      preparation: [
        "SMarinate chicken with all marination ingredients for 1 hour",
        "Cook marinated chicken until golden; set aside.",
        "In butter & oil, sauté onion, then add ginger-garlic paste.",
        "Add tomato puree and cook till oil separates.",
        "Mix in spices and cashew paste.",
        "Add cream and simmer.",
        "Add chicken to the gravy, cook for 10 minutes.",
        "Garnish with cream and coriander."
      ]
    },
    "chole-Bhature": {
      name: "Chole Bhature",
      image: "images/indian/Chole Bhature.jpg",
      ingredients: [
        "For chole:",
        "1 cup chickpeas (soaked overnight)",
        "2 onions (finely chopped)",
        "2 tomatoes (pureed)",
        "1 tbsp ginger-garlic paste",
        "2 green chilies (slit)",
        "1 tsp cumin seeds",
        "1 tsp turmeric powder",
        "1½ tsp coriander powder",
        "1 tsp red chili powder",
        "1 tsp garam masala","1 tsp chole masala (optional)",
        "Salt to taste",
        "2 tbsp oil",
        "Fresh coriander (for garnish)",
        "For Bhature (Fluffy Fried Bread):",
        "2 cups all-purpose flour (maida)",
        "2 tbsp semolina (sooji)",
        "¼ cup yogurt",
        "1 tsp sugar",
        "½ tsp salt",
        "½ tsp baking powder",
        "Water (as needed)",
        "Oil (for deep frying)"
      ],
      preparation: [
        "Making Chole:",
        "Pressure cook the soaked chickpeas with salt until soft.",
        "Heat oil in a pan, add cumin seeds. Once they splutter, add chopped onions.",
        "Sauté onions till golden brown. Add ginger-garlic paste and cook for 1–2 minutes.",
        "Add tomato puree, green chilies, and all the spices. Cook until oil separates.",
        "Add boiled chickpeas. Simmer for 10–15 minutes. Slightly mash some chickpeas for thickness.",
        "Garnish with chopped coriander leaves.",
        "Making Bhature:",
        "Mix flour, semolina, sugar, salt, and baking powder.",
        "Add yogurt and enough water to make a soft, smooth dough.",
        ":Cover and let it rest for 2–3 hours.",
        "Divide the dough into balls and roll into round discs.",
        "Heat oil and deep-fry the bhature until puffed and golden on both sides."
      ]
    },
    "Dal Makhani": {
      name: "Dal Makhini",
      image: "images/indian/Dal Makhani.jpg",
      ingredients: [
        "¾ cup whole black urad dal (black gram)",
        "2 tbsp rajma (kidney beans)",
        "3 cups water (for pressure cooking)",
        "2 tbsp butter + 1 tbsp oil",
        "1 finely chopped onion",
        "1½ tsp ginger-garlic paste",
        "2 pureed tomatoes",
        "Spices: 1 tsp red chili powder, 1 tsp coriander powder, ½ tsp cumin powder, salt",
        "¼ cup fresh cream",
        "Extra butter & cream for garnish",
        "Kasuri methi (dry fenugreek leaves, optional)"
      ],
      preparation: [
        "Soak urad dal and rajma overnight or at least 8 hours.",
        "Pressure cook the dal and rajma with 3 cups of water until soft.",
        "In a pan, heat butter and oil, sauté chopped onions until golden.",
        "Add ginger-garlic paste and cook for a minute.",
        "Add tomato puree and cook until oil separates.",
        "Add all dry spices and sauté for 2–3 minutes.",
        "Add cooked dal-rajma mixture and simmer for 25–30 minutes on low flame.",
        "Stir in cream and simmer another 5–10 minutes for creamy texture.",
        "Garnish with butter, cream, and kasuri methi (optional)."
      ]

    },
    "Gulab Jamun": {
      name: "Gulab Jamun",
      image: "images/indian/Gulab Jamun.jpg",
      ingredients: [
        "For Jamuns:",
        "1 cup milk powder",
        "¼ cup all-purpose flour (maida)",
        "2 tbsp ghee",
        "¼ cup milk (add little by little)",
        "½ tsp baking soda",
        "Oil or ghee for deep frying",
        "For Sugar Syrup:",
        "1½ cups sugar",
        "1½ cups water",
        "4 green cardamom pods",
        "A few saffron strands (optional)",
        "1 tsp rose water (optional)"
      ],
      preparation: [
        "In a bowl, mix milk powder, flour, baking soda, and ghee.",
        "Gradually add milk and knead gently into a soft dough. Rest for 10 minutes.",
        "Divide the dough into small smooth balls without cracks.",
        "Heat oil/ghee on medium-low flame and fry balls till golden brown. Stir continuously for even color.",
        "In a separate pan, prepare sugar syrup by boiling sugar, water, and cardamom for 10 minutes. Add saffron and rose water if using.",
        "Let the syrup cool slightly (it should be warm, not hot).",
        "Soak fried jamuns in warm syrup for at least 1 hour before serving.",
        "Serve warm or at room temperature."
     ]

    },
    "Idli": {
      name: "Idli",
      image: "images/indian/idli.jpg",
      ingredients: [
        "2 cups idli rice",
        "1 cup urad dal (split black gram)",
        "1 tsp fenugreek seeds (optional)",
        "Salt to taste",
        "Water (as needed)",
        "Oil or ghee for greasing idli molds"
      ],
      preparation: [
        "Rinse rice and urad dal (with fenugreek if using) separately 2–3 times.",
        "Soak urad dal and fenugreek together in water for 4–5 hours. Soak rice separately for the same time.",
        "Grind urad dal to a smooth and fluffy batter. Then grind rice to a slightly coarse batter.",
        "Mix both batters, add salt, and leave to ferment in a warm place for 8–12 hours (until doubled in volume).",
        "Grease idli molds with oil or ghee.",
        "Pour fermented batter into molds without overfilling.",
        "Steam in an idli cooker or steamer for 10–12 minutes.",
        "Check doneness with a toothpick—it should come out clean.",
        "Let cool slightly, then remove idlis and serve with chutney or sambar."
      ]

    },
    "panneer tikka": {
      name: "butter chicken",
      image: "images/indian/panneer tikka.jpg",
      ingredients: [
        "250g paneer (cottage cheese), cut into cubes",
        "1 cup thick curd (yogurt)",
        "1 tbsp ginger-garlic paste",
        "1 tsp red chili powder",
        "½ tsp turmeric powder",
        "1 tsp garam masala",
        "1 tsp coriander powder",
        "½ tsp cumin powder",
        "1 tsp chaat masala",
        "1 tbsp lemon juice",
        "1 tbsp mustard oil (optional)",
        "Salt to taste",
        "1 onion, cut into cubes",
        "1 capsicum, cut into cubes",
        "Skewers for grilling"
        ],
      preparation: [
        "In a bowl, whisk curd until smooth. Add ginger-garlic paste, all spices, lemon juice, mustard oil, and salt.",
        "Add paneer cubes, onion, and capsicum to the marinade. Mix gently and refrigerate for at least 1 hour.",
        "Preheat grill or oven to 200°C (392°F) or prepare a tawa.",
        "Thread paneer, onion, and capsicum onto skewers alternately.",
        "Grill or bake for 15–20 minutes or until slightly charred, turning occasionally.",
        "Alternatively, roast on a tawa with little oil until golden.",
        "Sprinkle chaat masala and serve hot with mint chutney and lemon wedges."
      ]

    },
    "Rogan Josh": {
      name: "butter chicken",
      image: "images/indian/Rogan Josh.jpg",
      ingredients: [
        "500g mutton (bone-in pieces)",
        "½ cup yogurt",
        "2 tbsp mustard oil or ghee",
        "2-3 cloves",
        "2-3 green cardamoms",
        "1 black cardamom",
        "1 bay leaf",
        "1-inch cinnamon stick",
        "1 tsp cumin seeds",
        "1½ tbsp ginger-garlic paste",
        "1 tsp Kashmiri red chili powder",
        "1 tsp coriander powder",
        "1 tsp fennel powder",
        "½ tsp turmeric powder",
        "½ tsp garam masala",
        "Salt to taste",
        "Water as needed",
        "Fresh coriander for garnish"
      ],
      preparation: [
        "Heat mustard oil in a pan until it starts to smoke, then lower heat.",
        "Add whole spices: cloves, cardamoms, bay leaf, cinnamon, and cumin. Sauté for a few seconds.",
        "Add ginger-garlic paste and cook until raw smell disappears.",
        "Add mutton and sear on high flame until it changes color.",
        "Lower heat and add whisked yogurt slowly, stirring continuously to avoid curdling.",
        "Add Kashmiri chili powder, coriander powder, turmeric, fennel powder, and salt.",
        "Mix well and cook until oil separates.",
        "Add enough water to cover the meat, cover, and simmer on low heat for 1.5–2 hours or until meat is tender.",
        "Finish with garam masala and garnish with fresh coriander.",
        "Serve hot with naan or steamed rice."
      ]

    },
    "samosa": {
      name: "butter chicken",
      image: "images/indian/samosa.jpg",
      ingredients: [
        "For Dough:",
        "2 cups all-purpose flour",
        "4 tbsp oil or ghee",
        "½ tsp carom seeds (ajwain)",
        "Salt to taste",
        "Water as needed",

        "For Filling:",
        "3-4 medium potatoes (boiled, peeled, mashed)",
        "½ cup green peas (boiled)",
        "1-2 green chilies (finely chopped)",
        "1 tsp ginger (grated)",
        "1 tsp cumin seeds",
        "1 tsp coriander powder",
        "½ tsp garam masala",
        "½ tsp red chili powder",
        "½ tsp amchur (dry mango powder)",
        "Salt to taste",
        "2 tbsp oil",
        "Fresh coriander leaves (chopped)",

        "Oil for deep frying"
      ],
      preparation: [
        "In a bowl, mix flour, salt, carom seeds, and oil. Rub together until crumbly.",
        "Gradually add water and knead into a stiff dough. Cover and rest for 30 minutes.",
        "Heat oil in a pan. Add cumin seeds, then green chilies, ginger, and peas. Sauté briefly.",
        "Add mashed potatoes, all spices, salt, and mix well. Cook for a few minutes and let it cool.",
        "Divide dough into small balls. Roll each into an oval, cut in half, and shape into cones.",
        "Fill cones with the potato filling and seal the edges using water.",
        "Heat oil and deep-fry samosas on medium flame until golden and crisp.",
        "Serve hot with chutney or ketchup."
      ]

    },

  },

  Chinese: {
    "kung-pao-chicken": {
      name: "Kung Pao Chicken",
      image: "images/chinese/Kung Pao Chicken.jpg",
      ingredients: [
        "500g chicken breast, diced",
        "1/2 cup peanuts",
        "2 tbsp soy sauce",
        "1 tbsp hoisin sauce",
        "1 tbsp rice vinegar",
        "2 cloves garlic, minced",
        "1 tsp ginger, minced",
        "2 dried red chilies",
        "1 tsp cornstarch",
        "Salt and pepper to taste",
        "2 tbsp vegetable oil"
      ],
      preparation: [
        "Marinate chicken with soy sauce and cornstarch.",
        "Heat oil, fry peanuts until golden, remove and set aside.",
        "Stir-fry garlic, ginger, and dried chilies until fragrant.",
        "Add chicken and cook until done.",
        "Add sauces and peanuts, mix well.",
        "Serve hot with steamed rice."
      ]
    }
  },

  Japanese: {
    "sushi": {
      name: "Sushi",
      image: "images/japanese/Sushi.jpg",
      ingredients: [
        "2 cups sushi rice",
        "3 cups water",
        "1/4 cup rice vinegar",
        "2 tbsp sugar",
        "1 tsp salt",
        "Nori sheets",
        "Fresh fish (salmon, tuna) or vegetables",
        "Soy sauce, wasabi, and pickled ginger for serving"
      ],
      preparation: [
        "Rinse rice until water runs clear.",
        "Cook rice with water.",
        "Mix vinegar, sugar, and salt, fold into cooked rice.",
        "Place nori on bamboo mat, spread rice thinly.",
        "Add fillings, roll tightly.",
        "Cut into pieces and serve with soy sauce, wasabi, and ginger."
      ]
    }
  },

  Korean: {
    "bibimbap": {
      name: "Bibimbap",
      image: "images/korian/Bibimbap.jpg",
      ingredients: [
        "2 cups cooked rice",
        "Assorted vegetables (spinach, carrots, bean sprouts)",
        "100g beef, sliced thin",
        "1 egg",
        "2 tbsp gochujang (Korean chili paste)",
        "1 tbsp sesame oil",
        "Salt and pepper to taste"
      ],
      preparation: [
        "Sauté each vegetable separately with salt.",
        "Cook beef with salt and pepper.",
        "Fry egg sunny-side up.",
        "Place rice in bowl, arrange vegetables and beef on top.",
        "Add fried egg and a dollop of gochujang.",
        "Drizzle sesame oil before serving."
      ]
    }
  },

  American: {
    "burger": {
      name: "Burger",
      image: "images/american/Cheeseburger.jpg",
      ingredients: [
        "500g ground beef",
        "1 onion, finely chopped",
        "1 egg",
        "Salt and pepper",
        "Burger buns",
        "Lettuce, tomato, cheese, pickles, ketchup, mustard"
      ],
      preparation: [
        "Mix beef, onion, egg, salt, and pepper.",
        "Form patties and grill or fry until cooked through.",
        "Toast buns lightly.",
        "Assemble burgers with lettuce, tomato, cheese, pickles, and sauces.",
        "Serve hot."
      ]
    }
  },

  African: {
    "jollof-rice": {
      name: "Jollof Rice",
      image: "images/african/Jollof Rice.webp",
      ingredients: [
        "2 cups long-grain parboiled rice",
        "1/4 cup vegetable oil",
        "1 onion, chopped",
        "2 cups tomato puree",
        "2 cups chicken broth",
        "1 tsp thyme",
        "1 bay leaf",
        "Salt and pepper",
        "1-2 scotch bonnet peppers (optional)"
      ],
      preparation: [
        "Heat oil and sauté onions until translucent.",
        "Add tomato puree and cook until thickened.",
        "Add spices and broth, bring to boil.",
        "Add rice, cover and cook on low heat until done.",
        "Serve hot."
      ]
    }
  },

  European: {
    "paella": {
      name: "Paella",
      image: "images/europian/Paella.jpg",
      ingredients: [
        "2 cups bomba or short-grain rice",
        "1/4 cup olive oil",
        "1 onion, chopped",
        "2 garlic cloves, minced",
        "1 red bell pepper, sliced",
        "1 tomato, chopped",
        "1 tsp smoked paprika",
        "4 cups chicken broth",
        "200g seafood mix",
        "Salt and pepper",
        "Fresh parsley"
      ],
      preparation: [
        "Heat oil in paella pan, sauté onion, garlic, and bell pepper.",
        "Add tomato and paprika, cook 5 minutes.",
        "Add rice and broth, bring to boil.",
        "Add seafood, cook uncovered on medium heat until rice is tender.",
        "Garnish with parsley and serve."
      ]
    }
  }
};

if (
  !allRecipeDetails[countryDetails] ||
  !allRecipeDetails[countryDetails][recipeId]
) {
  recipeTitle.textContent = "Recipe not found";
  ingredientsList.innerHTML = "";
  preparationSteps.innerHTML = "";
  recipeImage.style.display = "none";
} else {
  const recipe = allRecipeDetails[countryDetails][recipeId];
  recipeTitle.textContent = recipe.name;
  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.name;

  // Populate ingredients
  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(ingredient => {
    const li = document.createElement('li');
    li.textContent = ingredient;
    ingredientsList.appendChild(li);
  });

  // Populate preparation steps
  preparationSteps.innerHTML = "";
  recipe.preparation.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    preparationSteps.appendChild(li);
  });
}
