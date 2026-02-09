const RecipeApp = (function () {

  const recipes = [
    {
      name: "Pasta",
      difficulty: "EASY",
      time: 20,
      ingredients: ["Pasta", "Tomato Sauce", "Salt"],
      steps: [
        "Boil water",
        { step: "Cook pasta", substeps: ["Add pasta", "Stir occasionally"] },
        "Drain and serve"
      ]
    },
    {
      name: "Biryani",
      difficulty: "HARD",
      time: 60,
      ingredients: ["Rice", "Spices", "Chicken"],
      steps: [
        "Marinate chicken",
        {
          step: "Cook rice",
          substeps: [
            "Boil water",
            { step: "Add rice", substeps: ["Stir", "Cook 10 mins"] }
          ]
        },
        "Layer and steam"
      ]
    },
    {
      name: "Salad",
      difficulty: "EASY",
      time: 10,
      ingredients: ["Lettuce", "Tomato", "Cucumber"],
      steps: ["Chop veggies", "Mix", "Serve"]
    }
  ];

  let currentFilter = "ALL";
  let currentSort = null;

  const filterFunctions = {
    ALL: r => r,
    EASY: r => r.filter(x => x.difficulty === "EASY"),
    MEDIUM: r => r.filter(x => x.difficulty === "MEDIUM"),
    HARD: r => r.filter(x => x.difficulty === "HARD"),
    QUICK: r => r.filter(x => x.time < 30),
  };

  const sortFunctions = {
    NAME: r => [...r].sort((a, b) => a.name.localeCompare(b.name)),
    TIME: r => [...r].sort((a, b) => a.time - b.time),
  };

  function renderSteps(steps) {
    const ul = document.createElement("ul");
    steps.forEach(step => {
      const li = document.createElement("li");
      if (typeof step === "string") {
        li.textContent = step;
      } else {
        li.textContent = step.step;
        if (step.substeps) {
          li.appendChild(renderSteps(step.substeps)); // recursion
        }
      }
      ul.appendChild(li);
    });
    return ul;
  }

  function updateDisplay() {
    const list = document.getElementById("recipeList");
    list.innerHTML = "";

    const filtered = filterFunctions[currentFilter](recipes);
    const sorted = currentSort ? sortFunctions[currentSort](filtered) : filtered;

    sorted.forEach(recipe => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${recipe.name}</h3>
        <p>${recipe.difficulty} | ${recipe.time} mins</p>
        <button class="action" data-action="steps">Show Steps</button>
        <button class="action" data-action="ingredients">Show Ingredients</button>
        <div class="details"></div>
      `;

      list.appendChild(card);
    });
  }

  function handleClick(e) {
    const filter = e.target.dataset.filter;
    const sort = e.target.dataset.sort;
    const action = e.target.dataset.action;

    if (filter) {
      currentFilter = filter;
      updateDisplay();
    }

    if (sort) {
      currentSort = sort;
      updateDisplay();
    }

    if (action) {
      const card = e.target.closest(".card");
      const details = card.querySelector(".details");
      const name = card.querySelector("h3").textContent;
      const recipe = recipes.find(r => r.name === name);

      if (action === "steps") {
        details.innerHTML = "";
        details.appendChild(renderSteps(recipe.steps));
      }

      if (action === "ingredients") {
        details.innerHTML = "<ul>" + recipe.ingredients.map(i => `<li>${i}</li>`).join("") + "</ul>";
      }
    }
  }

  function init() {
    document.body.addEventListener("click", handleClick);
    updateDisplay();
  }

  return { init };

})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);
