// weekly.js - simplified version
// Handles displaying, editing, and managing saved meal plans (CRUD).

window.addEventListener("DOMContentLoaded", () => {
  // --- Elements ---
  const planList = document.getElementById("planList");
  const backBtn = document.getElementById("backBtn");
  const clearAllBtn = document.getElementById("clearAllBtn");
  const toFavBtn = document.getElementById("toFavBtn");

  // --- Button actions ---
  backBtn.addEventListener("click", () => window.close());
  clearAllBtn.addEventListener("click", clearAllPlans);
  toFavBtn.addEventListener("click", () => window.electronAPI.openFavorites());

  // --- Initial render ---
  showAllPlans();

  // ===== Functions =====

  // Display all meal plans saved in localStorage
  function showAllPlans() {
    const plans = window.CRUD.readPlans();
    planList.innerHTML = "";

    if (plans.length === 0) {
      planList.innerHTML = "<p>No meals yet. Add some from the search page!</p>";
      return;
    }

    plans.forEach((meal, index) => {
      const card = createMealCard(meal, index);
      planList.appendChild(card);
    });
  }

  // Create individual meal card
  function createMealCard(meal, index) {
    const card = document.createElement("div");
    card.className = "card";

    // --- Build card HTML ---
    card.innerHTML = `
      <img src="${meal.image}" alt="${meal.title}">
      <h3 contenteditable="false" class="title">${meal.title}</h3>
      <p><strong>Used:</strong> ${meal.used || "—"}</p>
      <p><strong>Missing:</strong> ${meal.missed || "—"}</p>

      <div class="stars" data-index="${index}">
        ${[1, 2, 3, 4, 5]
          .map(
            (n) =>
              `<span class="star ${n <= (meal.rating || 0) ? "selected" : ""}" data-value="${n}">&#9733;</span>`
          )
          .join("")}
      </div>

      <textarea class="reviewBox" placeholder="Write a review...">${meal.review || ""}</textarea>

      <div class="row" style="margin-top:8px;">
        <button class="btn saveBtn">Save</button>
        <button class="btn deleteBtn">Delete</button>
        <button class="btn editBtn">Edit Title</button>
      </div>
    `;

    // --- Star rating handler ---
    card.querySelectorAll(".star").forEach((star) => {
      star.addEventListener("click", () => {
        meal.rating = Number(star.dataset.value);
        window.CRUD.updatePlan(index, meal);
        updateStars(card, meal.rating);
      });
    });

    // --- Save review ---
    card.querySelector(".saveBtn").addEventListener("click", () => {
      meal.review = card.querySelector(".reviewBox").value;
      window.CRUD.updatePlan(index, meal);
      alert("✅ Review saved!");
    });

    // --- Delete meal ---
    card.querySelector(".deleteBtn").addEventListener("click", () => {
      if (confirm("Delete this meal?")) {
        window.CRUD.deletePlan(index);
        showAllPlans(); // re-render list
      }
    });

    // --- Edit title ---
    const titleEl = card.querySelector(".title");
    card.querySelector(".editBtn").addEventListener("click", () => {
      if (titleEl.isContentEditable) {
        titleEl.contentEditable = "false";
        meal.title = titleEl.textContent.trim() || meal.title;
        window.CRUD.updatePlan(index, meal);
      } else {
        titleEl.contentEditable = "true";
        titleEl.focus();
      }
    });

    return card;
  }

  // --- Helper: visually update stars ---
  function updateStars(card, rating) {
    card.querySelectorAll(".star").forEach((s) => {
      s.classList.toggle("selected", Number(s.dataset.value) <= rating);
    });
  }

  // --- Clear all plans ---
  function clearAllPlans() {
    if (confirm("Are you sure you want to clear all meals?")) {
      window.CRUD.clearAll();
      showAllPlans();
    }
  }
});
