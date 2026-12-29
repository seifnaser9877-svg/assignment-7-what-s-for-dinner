// Each object in this array describes one meal.
const meals = [
  {
    name: "Margherita Pizza",
    image: "pizza.avif",
    description: "Thin crust pizza with fresh mozzarella and basil",
    level: "Easy",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    prep: 15,
    cook: 12,
    servings: 2,
    ingredients: [
      "250g pizza dough",
      "100g crushed tomatoes",
      "125g fresh mozzarella",
      "1 tablespoon olive oil",
      "1 garlic clove, grated",
      "A pinch of salt",
      "Fresh basil leaves",
    ],
    instructions: [
      "Heat the oven to 250°C with a baking tray inside.",
      "Mix the tomatoes with garlic, salt and half the oil.",
      "Stretch the dough into a circle, leaving a thicker rim.",
      "Spread on the sauce and scatter torn mozzarella over the top.",
      "Bake on the hot tray for 10–12 minutes until the crust is golden.",
      "Finish with fresh basil and the remaining olive oil.",
    ],
    nutrition: {
      calories: 535,
      protein: 23,
      carbs: 66,
      fat: 19,
      fiber: 4,
      sodium: 850,
    },
    tips: [
      "Bring the dough to room temperature before stretching.",
      "Drain the mozzarella before tearing it.",
      "Keep the sauce thin so the center stays crisp.",
      "Add basil after baking to keep it green.",
    ],
  },
  {
    name: "Classic Beef Burger",
    image: "burger.avif",
    description: "Juicy beef patties with melted cheese and fresh toppings",
    level: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 421,
    prep: 15,
    cook: 20,
    servings: 4,
    ingredients: [
      "600g ground beef",
      "4 burger buns",
      "4 cheddar slices",
      "1 red onion, sliced",
      "2 tomatoes, sliced",
      "4 lettuce leaves",
      "4 tablespoons burger sauce",
      "Salt and black pepper",
    ],
    instructions: [
      "Divide the beef into four equal portions and shape into patties.",
      "Season both sides with salt and pepper and heat a heavy pan.",
      "Cook the patties on both sides until thoroughly cooked through.",
      "Lay a slice of cheddar on each patty and cover until melted.",
      "Toast the buns, spread on the sauce and layer with lettuce, beef, tomatoes and onion.",
    ],
    nutrition: {
      calories: 620,
      protein: 41,
      carbs: 38,
      fat: 34,
      fiber: 3,
      sodium: 810,
    },
    tips: [
      "Handle the meat gently to keep it tender.",
      "Make a shallow dip in the center of each patty.",
      "Avoid pressing the patties while cooking.",
      "Toast the buns in the same pan for extra flavor.",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    image: "masala.avif",
    description: "Tender spiced chicken in a creamy tomato sauce",
    level: "Intermediate",
    cuisine: "Indian",
    rating: 4.8,
    reviews: 367,
    prep: 20,
    cook: 35,
    servings: 4,
    ingredients: [
      "600g boneless chicken, cubed",
      "100g plain yogurt",
      "2 tablespoons tikka masala spice blend",
      "1 tablespoon oil",
      "1 onion, chopped",
      "2 garlic cloves, crushed",
      "1 tablespoon grated ginger",
      "400g crushed tomatoes",
      "120ml cream",
      "Salt and fresh cilantro",
    ],
    instructions: [
      "Coat the chicken with yogurt and half the spices. Chill while preparing the sauce.",
      "Heat the oil in a skillet and brown the chicken in batches. Set aside.",
      "Soften the onion in the same pan, then add garlic, ginger and the remaining spices.",
      "Stir in the tomatoes and simmer for 10 minutes.",
      "Return the chicken to the sauce and cook until fully cooked through.",
      "Stir in cream, season with salt and scatter cilantro on top.",
    ],
    nutrition: {
      calories: 415,
      protein: 39,
      carbs: 14,
      fat: 23,
      fiber: 3,
      sodium: 560,
    },
    tips: [
      "Use thick yogurt so the spices cling to the chicken.",
      "Brown the chicken in a single layer.",
      "Turn down the heat before stirring in the cream.",
      "Serve with warm naan or basmati rice.",
    ],
  },
  {
    name: "Beef Tacos",
    image: "tacos.avif",
    description: "Warm tortillas filled with spiced beef and fresh salsa",
    level: "Easy",
    cuisine: "Mexican",
    rating: 4.7,
    reviews: 389,
    prep: 15,
    cook: 15,
    servings: 4,
    ingredients: [
      "8 small corn tortillas",
      "450g ground beef",
      "1 small onion, chopped",
      "2 teaspoons taco seasoning",
      "2 tomatoes, diced",
      "1 lime",
      "1 handful cilantro",
      "1 avocado, sliced",
    ],
    instructions: [
      "Brown the beef with half the chopped onion, breaking up the meat.",
      "Add the seasoning and a splash of water. Simmer until the beef is fully cooked.",
      "Mix the tomatoes, remaining onion, cilantro and lime juice in a bowl.",
      "Warm the tortillas on both sides in a dry skillet.",
      "Fill each tortilla with beef, spoon on the salsa and finish with avocado.",
    ],
    nutrition: {
      calories: 445,
      protein: 29,
      carbs: 35,
      fat: 21,
      fiber: 7,
      sodium: 490,
    },
    tips: [
      "Use a hot skillet to brown the beef.",
      "Wrap warm tortillas in a clean towel.",
      "Drain any extra liquid from the salsa.",
      "Add the avocado just before serving.",
    ],
  },
  {
    name: "Lasagna Bolognese",
    image: "lasagna.avif",
    description: "Layers of pasta, slow-simmered beef and creamy béchamel",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 478,
    prep: 30,
    cook: 90,
    servings: 6,
    ingredients: [
      "12 oven-ready lasagna sheets",
      "500g ground beef",
      "700g tomato passata",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g grated mozzarella",
      "80g grated parmesan",
      "Fresh basil",
    ],
    instructions: [
      "Brown the beef in a large pan and soften the onion and carrots in the rendered fat.",
      "Pour in the passata and simmer gently for 40 minutes. Preheat the oven to 190°C.",
      "Spread a little meat sauce over the bottom of a baking dish.",
      "Layer pasta, meat sauce, béchamel and cheese. Repeat until all the pasta is covered.",
      "Cover and bake for 25 minutes, then uncover and bake for 15 minutes until golden and tender.",
      "Rest for 10 minutes and top with fresh basil before slicing.",
    ],
    nutrition: {
      calories: 660,
      protein: 42,
      carbs: 60,
      fat: 28,
      fiber: 5,
      sodium: 890,
    },
    tips: [
      "Keep the sauce loose enough to soften the pasta.",
      "Cover the edges of every sheet with sauce.",
      "Grate the cheese fresh for even melting.",
      "Rest before cutting for clean layers.",
    ],
  },
  {
    name: "Pad Thai",
    image: "pad-thai.avif",
    description: "Rice noodles with shrimp, tamarind, lime and peanuts",
    level: "Intermediate",
    cuisine: "Thai",
    rating: 4.8,
    reviews: 332,
    prep: 20,
    cook: 15,
    servings: 2,
    ingredients: [
      "160g flat rice noodles",
      "200g peeled shrimp",
      "2 eggs",
      "1 tablespoon oil",
      "2 tablespoons tamarind paste",
      "1 tablespoon fish sauce",
      "1 tablespoon brown sugar",
      "1 cup bean sprouts",
      "2 tablespoons crushed peanuts",
      "1 lime",
    ],
    instructions: [
      "Soak the noodles according to the package directions and drain.",
      "Mix tamarind, fish sauce and brown sugar in a small bowl.",
      "Heat the oil in a wok and cook the shrimp until opaque. Transfer to a plate.",
      "Scramble the eggs in the wok until set, then toss in the noodles and sauce.",
      "Return the shrimp, add the sprouts and toss until heated through.",
      "Top with crushed peanuts and serve with lime wedges.",
    ],
    nutrition: {
      calories: 590,
      protein: 36,
      carbs: 83,
      fat: 13,
      fiber: 4,
      sodium: 930,
    },
    tips: [
      "Stop soaking while the noodles still have some bite.",
      "Mix the sauce before heating the wok.",
      "Use tongs to lift and turn the noodles.",
      "Squeeze lime over each plate just before eating.",
    ],
  },
  {
    name: "Creamy Spaghetti Carbonara",
    image: "carbonara.avif",
    description: "Silky spaghetti with parmesan, smoked beef and pepper",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 415,
    prep: 10,
    cook: 20,
    servings: 2,
    ingredients: [
      "180g spaghetti",
      "80g smoked beef strips",
      "2 pasteurized eggs",
      "50g parmesan, finely grated",
      "1 teaspoon black pepper",
      "1 teaspoon olive oil",
      "Salt for the cooking water",
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente. Save a cup of cooking water.",
      "Crisp the smoked beef in olive oil in a wide pan.",
      "Whisk the eggs with grated parmesan and black pepper.",
      "Toss the drained pasta with the beef and remove the pan from the heat.",
      "Stir in the egg mixture, tossing continuously. Add warm pasta water a spoonful at a time until silky.",
    ],
    nutrition: {
      calories: 595,
      protein: 34,
      carbs: 67,
      fat: 21,
      fiber: 3,
      sodium: 770,
    },
    tips: [
      "Grate the cheese finely for a smooth sauce.",
      "Keep a mug by the stove for pasta water.",
      "Take the pan off the heat before adding eggs.",
      "Serve immediately in warm bowls.",
    ],
  },
  {
    name: "Tomato Basil Soup",
    image: "soup.avif",
    description: "Roasted tomatoes blended with garlic and fresh herbs",
    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.7,
    reviews: 243,
    prep: 15,
    cook: 40,
    servings: 4,
    ingredients: [
      "1kg ripe tomatoes, halved",
      "1 onion, quartered",
      "4 garlic cloves",
      "2 tablespoons olive oil",
      "500ml vegetable stock",
      "1 handful fresh basil",
      "60ml cream",
      "Salt and pepper",
    ],
    instructions: [
      "Heat the oven to 200°C. Put the tomatoes, onion and garlic on a tray.",
      "Drizzle with olive oil, season and roast for 30 minutes.",
      "Move the vegetables and their juices to a pot, add stock and simmer for 10 minutes.",
      "Take the pot off the heat, add basil and blend with an immersion blender.",
      "Swirl in the cream and adjust the seasoning.",
    ],
    nutrition: {
      calories: 185,
      protein: 4,
      carbs: 16,
      fat: 12,
      fiber: 4,
      sodium: 430,
    },
    tips: [
      "Use ripe tomatoes for natural sweetness.",
      "Tuck garlic under the tomatoes to prevent burning.",
      "Save a few basil leaves for garnish.",
      "Pair with crunchy toasted bread.",
    ],
  },
  {
    name: "Chicken Fried Rice",
    image: "rice.avif",
    description: "Golden stir-fried rice with chicken, egg and vegetables",
    level: "Easy",
    cuisine: "Asian",
    rating: 4.6,
    reviews: 295,
    prep: 10,
    cook: 15,
    servings: 3,
    ingredients: [
      "3 cups chilled cooked rice",
      "250g cooked chicken, diced",
      "2 eggs, beaten",
      "1 carrot, diced",
      "½ cup peas",
      "2 spring onions",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat half the oil in a wok, scramble the eggs until set and set them aside.",
      "Stir-fry the diced carrot and peas in the remaining oil until tender.",
      "Add chicken and rice. Break up any clumps and stir-fry until steaming hot throughout.",
      "Pour the soy sauce around the edges of the wok and toss.",
      "Fold the eggs back into the rice and sprinkle with sliced spring onions.",
    ],
    nutrition: {
      calories: 465,
      protein: 35,
      carbs: 52,
      fat: 12,
      fiber: 3,
      sodium: 730,
    },
    tips: [
      "Separate the rice grains before cooking.",
      "Dice the vegetables to a similar size.",
      "Use a wide pan so the rice can brown.",
      "Taste before adding any extra salt.",
    ],
  },
  {
    name: "Avocado Quinoa Bowl",
    image: "bowl.avif",
    description: "A colorful grain bowl with avocado and sesame tofu",
    level: "Easy",
    cuisine: "Fusion",
    rating: 4.7,
    reviews: 268,
    prep: 15,
    cook: 20,
    servings: 2,
    ingredients: [
      "120g quinoa",
      "200g firm tofu, cubed",
      "1 avocado, sliced",
      "1 cup cherry tomatoes",
      "1 cup shredded purple cabbage",
      "½ cup corn",
      "1 tablespoon sesame oil",
      "1 tablespoon soy sauce",
      "1 lime",
    ],
    instructions: [
      "Rinse the quinoa and simmer in twice its volume of water until tender.",
      "Pat the tofu dry and sear in sesame oil until crisp. Toss with soy sauce.",
      "Slice the tomatoes and toss the shredded cabbage with half the lime juice.",
      "Divide the quinoa between two bowls and arrange the tofu, avocado and vegetables on top.",
      "Finish each bowl with a squeeze of fresh lime.",
    ],
    nutrition: {
      calories: 605,
      protein: 25,
      carbs: 65,
      fat: 27,
      fiber: 14,
      sodium: 550,
    },
    tips: [
      "Rinse quinoa to remove any bitterness.",
      "Dry the tofu well for crisp edges.",
      "Massage the cabbage briefly with lime juice.",
      "Slice avocado just before serving.",
    ],
  },
  {
    name: "Garlic Sesame Noodles",
    image: "noodles.avif",
    description: "Wok-tossed noodles with garlic, ginger and crunchy greens",
    level: "Easy",
    cuisine: "Asian",
    rating: 4.6,
    reviews: 289,
    prep: 10,
    cook: 15,
    servings: 2,
    ingredients: [
      "180g egg noodles",
      "3 garlic cloves, minced",
      "1 teaspoon grated ginger",
      "1 tablespoon sesame oil",
      "2 tablespoons soy sauce",
      "1 carrot, cut into strips",
      "1 cup shredded cabbage",
      "2 spring onions",
    ],
    instructions: [
      "Cook the noodles according to the packet instructions, then drain.",
      "Heat sesame oil in a wide pan and stir in the garlic and ginger for 30 seconds.",
      "Add carrot and cabbage and stir-fry until just tender.",
      "Toss the noodles with the vegetables and soy sauce until evenly coated.",
      "Slice the spring onions and scatter over the noodles.",
    ],
    nutrition: {
      calories: 440,
      protein: 15,
      carbs: 72,
      fat: 10,
      fiber: 5,
      sodium: 950,
    },
    tips: [
      "Prepare all the vegetables before heating the wok.",
      "Slice the carrots thinly so they cook quickly.",
      "Add a splash of noodle water if the sauce feels dry.",
      "Try a pinch of chili flakes for heat.",
    ],
  },
  {
    name: "Garden Salad",
    image: "salad.avif",
    description: "Crisp greens, cherry tomatoes and a lemon dressing",
    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviews: 186,
    prep: 15,
    cook: 0,
    servings: 2,
    ingredients: [
      "1 head romaine lettuce",
      "1 cup cherry tomatoes",
      "1 cucumber",
      "½ red onion",
      "60g crumbled feta",
      "2 tablespoons olive oil",
      "1 lemon",
      "Salt and black pepper",
    ],
    instructions: [
      "Rinse and dry the lettuce, then tear it into small pieces.",
      "Halve the tomatoes and thinly slice the cucumber and onion.",
      "Whisk lemon juice with oil, salt and pepper.",
      "Toss the vegetables with the dressing and crumble the feta over the salad.",
    ],
    nutrition: {
      calories: 255,
      protein: 7,
      carbs: 12,
      fat: 20,
      fiber: 4,
      sodium: 390,
    },
    tips: [
      "Dry the lettuce so the dressing sticks.",
      "Soak sharp onion slices in cold water for a few minutes.",
      "Season lightly because the cheese is salty.",
      "Dress the salad just before serving.",
    ],
  },
];

let current = -1;
let recent = [];
let saved = [];
let quickOnly = false;
const tabs = document.querySelectorAll(".tabs button");
const panels = document.querySelectorAll(".content > *");

function get(id) {
  return document.getElementById(id);
}

// Choose a different meal each time.
function randomMeal() {
  let choices = [];
  for (let i = 0; i < meals.length; i++) {
    let time = meals[i].prep + meals[i].cook;
    if (i !== current && (!quickOnly || time <= 45)) {
      choices.push(i);
    }
  }
  let number = Math.floor(Math.random() * choices.length);
  showMeal(choices[number]);
}

function showMeal(index) {
  current = index;
  let meal = meals[index];
  get("picture").src = "image/" + meal.image;
  get("picture").alt = meal.name;
  get("name").textContent = meal.name;
  get("description").textContent = meal.description;
  get("level").textContent = meal.level;
  get("cuisine").textContent = meal.cuisine;
  get("rating").textContent = meal.rating;
  get("reviews").textContent = "(" + meal.reviews + " reviews)";
  get("prep").textContent = meal.prep + " min";
  get("cook").textContent = meal.cook + " min";
  get("servings").textContent = meal.servings + " people";
  get("warning").hidden = meal.prep + meal.cook <= 45;

  showItems("ingredients", meal.ingredients);
  showItems("instructions", meal.instructions);
  showItems("tips", meal.tips);

  let food = meal.nutrition;
  get("calories").textContent = food.calories + " kcal";
  get("protein").textContent = food.protein + "g";
  get("carbs").textContent = food.carbs + "g";
  get("fat").textContent = food.fat + "g";
  get("fiber").textContent = food.fiber + "g";
  get("sodium").textContent = food.sodium + "mg";

  let position = recent.indexOf(index);
  if (position !== -1) recent.splice(position, 1);
  recent.unshift(index);
  updateSaveButton();
  document.querySelector(".details").scrollTop = 0;
  document.querySelector(".content").scrollTop = 0;
  window.scrollTo(0, 0);
}

function showItems(id, items) {
  let list = "";
  for (let i = 0; i < items.length; i++) {
    list += "<li>" + items[i] + "</li>";
  }
  get(id).innerHTML = list;
}

function showTab(number) {
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle("active", i === number);
    tabs[i].setAttribute("aria-pressed", i === number);
    panels[i].hidden = i !== number;
  }
  document.querySelector(".content").scrollTop = 0;
}

// Header and saved recipes
function toggleMenu() {
  let open = document.querySelector("nav").classList.toggle("open");
  document.querySelector(".menu").setAttribute("aria-expanded", open);
}

function openDialog(id) {
  if (document.querySelector("nav.open")) toggleMenu();
  get("profile").close();
  get("summary").textContent =
    saved.length + " saved · " + recent.length + " recently viewed";
  get("quick").checked = quickOnly;
  get(id).showModal();
}

function applySettings() {
  quickOnly = get("quick").checked;
  get("settings").close();
  if (quickOnly && !get("warning").hidden) randomMeal();
}

function updateSaveButton() {
  let isSaved = saved.includes(current);
  get("save").setAttribute("aria-pressed", isSaved);
  get("save").title = isSaved ? "Remove from saved" : "Save recipe";
}

function toggleSave() {
  let position = saved.indexOf(current);
  if (position === -1) {
    saved.push(current);
  } else {
    saved.splice(position, 1);
  }
  updateSaveButton();
  try {
    localStorage.setItem("dinnerSaved", JSON.stringify(saved));
  } catch {
    // The saved list still works for this session if storage is blocked.
  }
}

function openList(title, list) {
  get("listTitle").textContent = title;
  let html = "";
  for (let i = 0; i < list.length; i++) {
    let index = list[i];
    let meal = meals[index];
    html += `<button onclick="selectMeal(${index})">
               <img src="image/${meal.image}" alt="">${meal.name}
             </button>`;
  }
  get("mealList").innerHTML =
    html || "<p>Use the bookmark on a recipe to save it here.</p>";
  openDialog("collection");
}

function selectMeal(index) {
  get("collection").close();
  showTab(0);
  showMeal(index);
}

function shareRecipe() {
  let meal = meals[current];
  get("recipeText").value =
    meal.name +
    "\n\nIngredients\n" +
    meal.ingredients.join("\n") +
    "\n\nInstructions\n" +
    meal.instructions.join("\n");
  get("copy").textContent = "Copy recipe";
  openDialog("shareBox");
}

async function copyRecipe() {
  try {
    await navigator.clipboard.writeText(get("recipeText").value);
    get("copy").textContent = "Copied!";
  } catch {
    get("recipeText").select();
    get("copy").textContent = "Select Copy from your device menu";
  }
}

try {
  saved = JSON.parse(localStorage.getItem("dinnerSaved")) || [];
} catch {
  saved = [];
}
showTab(0);
randomMeal();
