export function renderMeals() {
  return `
    <h2>Meals & Recipes</h2>
    <div id="meal-loader" class="loader"></div>
    <div id="meal-grid" class="meal-grid" hidden></div>
  `;
}

export async function initMeals() {
  var res = await fetch('https://api.freeapi.app/api/v1/public/meals');
  var meals = (await res.json()).data.data;

  var grid = document.getElementById('meal-grid');
  var html = '';
  for (var i = 0; i < meals.length; i++) {
    var m = meals[i];
    html += '<div class="meal-card">';
    html += '<img src="' + m.strMealThumb + '">';
    html += '<div class="meal-info">';
    html += '<span class="meal-tag">' + m.strCategory + ' - ' + m.strArea + '</span>';
    html += '<h3>' + m.strMeal + '</h3>';
    html += '<p>' + m.strInstructions + '</p>';
    html += '</div></div>';
  }
  grid.innerHTML = html;
  document.getElementById('meal-loader').hidden = true;
  grid.hidden = false;
}
