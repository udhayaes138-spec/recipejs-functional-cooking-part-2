// ============================================
// RECIPE DATA
// ============================================

const recipes = [
    { title: "Spaghetti Bolognese", difficulty: "medium", time: 45 },
    { title: "Grilled Cheese Sandwich", difficulty: "easy", time: 10 },
    { title: "Chicken Curry", difficulty: "hard", time: 60 },
    { title: "Pancakes", difficulty: "easy", time: 20 },
    { title: "Caesar Salad", difficulty: "easy", time: 15 },
    { title: "Beef Steak", difficulty: "hard", time: 50 },
    { title: "Vegetable Stir Fry", difficulty: "medium", time: 25 },
    { title: "Omelette", difficulty: "easy", time: 8 }
];

// ============================================
// STATE MANAGEMENT
// ============================================

let currentFilter = "all";
let currentSort = "none";

// ============================================
// DOM REFERENCES
// ============================================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ============================================
// RENDER FUNCTION
// ============================================

const renderRecipes = (recipeList) => {
    recipeContainer.innerHTML = "";

    recipeList.forEach(recipe => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");

        card.innerHTML = `
            <h2>${recipe.title}</h2>
            <p class="recipe-meta">
                Difficulty: ${recipe.difficulty} <br>
                Time: ${recipe.time} mins
            </p>
        `;

        recipeContainer.appendChild(card);
    });
};

// ============================================
// PURE FILTER FUNCTIONS
// ============================================

const filterByDifficulty = (recipes, difficulty) => {
    return recipes.filter(recipe => recipe.difficulty === difficulty);
};

const filterByTime = (recipes, maxTime) => {
    return recipes.filter(recipe => recipe.time <= maxTime);
};

const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case "easy":
        case "medium":
        case "hard":
            return filterByDifficulty(recipes, filterType);
        case "quick":
            return filterByTime(recipes, 30);
        case "all":
        default:
            return recipes;
    }
};

// ============================================
// PURE SORT FUNCTIONS
// ============================================

const sortByName = (recipes) => {
    return [...recipes].sort((a, b) =>
        a.title.localeCompare(b.title)
    );
};

const sortByTime = (recipes) => {
    return [...recipes].sort((a, b) =>
        a.time - b.time
    );
};

const applySort = (recipes, sortType) => {
    switch (sortType) {
        case "name":
            return sortByName(recipes);
        case "time":
            return sortByTime(recipes);
        case "none":
        default:
            return recipes;
    }
};

// ============================================
// MAIN UPDATE FUNCTION
// ============================================

const updateDisplay = () => {
    let recipesToDisplay = recipes;

    recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
    recipesToDisplay = applySort(recipesToDisplay, currentSort);

    renderRecipes(recipesToDisplay);

    console.log(
        `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
    );
};

// ============================================
// ACTIVE BUTTON STATE
// ============================================

const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.filter === currentFilter) {
            btn.classList.add("active");
        }
    });

    sortButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.sort === currentSort) {
            btn.classList.add("active");
        }
    });
};

// ============================================
// EVENT LISTENERS
// ============================================

filterButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        currentFilter = event.target.dataset.filter;
        updateActiveButtons();
        updateDisplay();
    });
});

sortButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        currentSort = event.target.dataset.sort;
        updateActiveButtons();
        updateDisplay();
    });
});

// ============================================
// INITIALIZATION
// ============================================

updateDisplay();
