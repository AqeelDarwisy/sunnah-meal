window.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("favoritesList");
  const plans = window.CRUD.readPlans();
  const top = plans.filter(p => Number(p.rating || 0) >= 4);
  if (top.length === 0) {
    list.innerHTML = "<p>No top-rated meals yet. Rate some meals 4 or 5 stars.</p>";
    return;
  }
  top.forEach(meal => {
    const card = document.createElement("div");
    card.className = "card";
    const stars = [1,2,3,4,5].map(n => n <= (meal.rating||0) ? "★" : "☆").join(' ');
    card.innerHTML = `
      <img src="${meal.image}" alt="${meal.title}">
      <h3>${meal.title}</h3>
      <p><strong>Used:</strong> ${meal.used || "—"}</p>
      <p style="margin-top:6px"><strong>Review:</strong> ${meal.review || "No review"}</p>
      <p style="margin-top:6px;color:#b38b59;font-weight:700">${stars}</p>
    `;
    list.appendChild(card);
  });
});
