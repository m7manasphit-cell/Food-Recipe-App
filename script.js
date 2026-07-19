const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const recipeContainer = document.getElementById("recipeContainer");

// Load Pizza Recipes on Start
window.onload = function () {
    getRecipes("pizza");
};

// Search Button
searchBtn.addEventListener("click", function () {
    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a recipe name.");
        return;
    }

    getRecipes(query);
});

// Search on Enter Key
searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

// Fetch Recipes
async function getRecipes(query) {
    recipeContainer.innerHTML = "<h2>Loading Recipes...</h2>";

    try {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );

        const data = await response.json();

        recipeContainer.innerHTML = "";

        if (!data.meals) {
            recipeContainer.innerHTML =
                "<h2>No recipes found. Try another recipe.</h2>";
            return;
        }

        data.meals.forEach((meal) => {
            const recipeCard = document.createElement("div");
            recipeCard.classList.add("recipe-card");

            recipeCard.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <button onclick="window.open('${meal.strSource || meal.strYoutube}','_blank')">
                    View Recipe
                </button>
            `;

            recipeContainer.appendChild(recipeCard);
        });

    } catch (error) {
        recipeContainer.innerHTML =
            "<h2>Error loading recipes. Please try again later.</h2>";
        console.error(error);
    }
}