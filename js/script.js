document.addEventListener("DOMContentLoaded", function () {
  const mealImage = document.getElementById("meal-image");
  const mealTitle = document.getElementById("meal-title");
  const mealDesc = document.getElementById("meal-desc");
  const mealType = document.getElementById("meal-type");
  const mealCategory = document.getElementById("meal-category");
  const mealRating = document.getElementById("meal-rating");
  const mealReviews = document.getElementById("meal-reviews");
  const mealPrep = document.getElementById("meal-prep");
  const mealCook = document.getElementById("meal-cook");
  const mealServings = document.getElementById("meal-servings");
  const nutriCalories = document.getElementById("nutri-calories");
  const nutriProtein = document.getElementById("nutri-protein");
  const nutriCarbs = document.getElementById("nutri-carbs");
  const nutriFat = document.getElementById("nutri-fat");
  const nutriFiber = document.getElementById("nutri-fiber");
  const nutriSodium = document.getElementById("nutri-sodium");
  const ingredientsPane = document.getElementById("nav-ingredients2");
  const instructionsPane = document.getElementById("nav-instructions2");
  const tipsPane = document.getElementById("nav-chefs-tips2");
  const btnTry = document.getElementById("btn-try");
  let lastIndex = -1;

  function getRandomMeal() {
    let index;
    do {
      index = Math.floor(Math.random() * meals.length);
    } while (index === lastIndex);
    lastIndex = index;
    return meals[index];
  }
  const meal = getRandomMeal();
  function renderMeal(meal) {
   
    mealTitle.textContent = meal.title;
    mealDesc.textContent = meal.description;
    mealType.textContent = meal.type;
    mealCategory.textContent = meal.category;
    mealRating.textContent = meal.rating;
    mealReviews.textContent = meal.reviews;
    mealPrep.textContent = meal.prep; 
    mealCook.textContent = meal.cook;
    mealServings.textContent = meal.servings;

    
    nutriCalories.textContent = meal.nutrition.calories;
    nutriProtein.textContent = meal.nutrition.protein;
    nutriCarbs.textContent = meal.nutrition.carbs;
    nutriFat.textContent = meal.nutrition.fat;
    nutriFiber.textContent = meal.nutrition.fiber;
    nutriSodium.textContent = meal.nutrition.sodium;
    mealImage.src = meal.image;
    mealImage.alt = meal.title;

  
    ingredientsPane.innerHTML = "";
    meal.ingredients.forEach(function (item, i) {
      ingredientsPane.innerHTML += `<p><span>${i + 1}</span>${item}</p>`;
    });

    
    instructionsPane.innerHTML = "";
    meal.instructions.forEach(function (step, i) {
      instructionsPane.innerHTML += `<p class="p-instructions"><span>${i + 1}</span>${step}</p>`;
    });

    
    tipsPane.innerHTML = "";
    meal.tips.forEach(function (tip) {
      tipsPane.innerHTML += `
      <div class="tip-card">
        <div class="tip-check"><i class="fa-solid fa-check"></i></div>
        <p class="tip-text">${tip}</p>
      </div>`;
    });

    const firstTab = document.getElementById("nav-ingredients-tab2");
    bootstrap.Tab.getOrCreateInstance(firstTab).show();
  }
  btnTry.addEventListener("click", function () {
    const meal = getRandomMeal();
    renderMeal(meal);
  });

});