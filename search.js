
window.addEventListener("DOMContentLoaded", () => {
  // --- Element references ---
  const input = document.getElementById("ingredientInput");
  const searchBtn = document.getElementById("searchBtn");
  const resultsDiv = document.getElementById("results");
  const openWeekly = document.getElementById("openWeekly");
  const openFav = document.getElementById("openFav");

  // APII
  const API_KEY = "376aaf6d7a354555b0c990428ed16dd3";

  //BUTTONNSS
  openWeekly.addEventListener("click", () => window.electronAPI.openWeekly());
  openFav.addEventListener("click", () => window.electronAPI.openFavorites());

  // we be searchin
  searchBtn.addEventListener("click", async () => {
    const ingredient = input.value.trim();

    if (!ingredient) {
      resultsDiv.innerHTML = "<p>Please enter an ingredient.</p>";
      return;
    }

    resultsDiv.innerHTML = "<p>Loading recipes...</p>";

    try {
      const data = await fetchRecipes(ingredient);
      renderRecipes(data);
    } catch (error) {
      console.error("API error:", error);
      resultsDiv.innerHTML = "<p>Could not fetch recipes. Please try again.</p>";
    }
  });

  // fetch
  async function fetchRecipes(ingredient) {
    const url = `https://api.spoonacular.com/recipes/findByIngredients?apiKey=${API_KEY}&ingredients=${encodeURIComponent(
      ingredient
    )}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Network response was not ok");
    return await response.json();
  }

  // --- Display search results on screen ---
  function renderRecipes(recipes) {
    if (!Array.isArray(recipes) || recipes.length === 0) {
      resultsDiv.innerHTML = "<p>No recipes found for that ingredient.</p>";
      return;
    }

    resultsDiv.innerHTML = ""; // clear previous results

    recipes.forEach((recipe) => {
      const card = createRecipeCard(recipe);
      resultsDiv.appendChild(card);
    });
  }

  // --- Create individual recipe card ---
  function createRecipeCard(recipe) {
    const used = (recipe.usedIngredients || []).map(i => i.name).join(", ");
    const missed = (recipe.missedIngredients || []).map(i => i.name).join(", ");

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <h3>${recipe.title}</h3>
      <p><strong>Used:</strong> ${used || "—"}</p>
      <p><strong>Missing:</strong> ${missed || "—"}</p>
      <div class="row">
        <button class="btn addBtn">Add to Plan</button>
        <button class="btn viewBtn">View Weekly</button>
      </div>
    `;

    // Add to plan button
    card.querySelector(".addBtn").addEventListener("click", () => {
      const item = {
        title: recipe.title,
        image: recipe.image,
        used,
        missed,
        review: "",
        rating: 0,
        sourceId: recipe.id || null,
      };
      window.CRUD.createPlan(item);
      alert(`✅ ${recipe.title} added to your weekly plan!`);
    });

    // View weekly plan
    card.querySelector(".viewBtn").addEventListener("click", () => {
      window.electronAPI.openWeekly();
    });

    return card;
  }
});
