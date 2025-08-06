const form = document.getElementById('recipe-form');
const recipeList = document.getElementById('recipe-list');

window.onload = () => {
  const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
  recipes.forEach(createCard);
};

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const ingredients = document.getElementById('ingredients').value.trim();
  const image = document.getElementById('image').value.trim();

  const recipe = { title, ingredients, image };

  const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
  recipes.push(recipe);
  localStorage.setItem("recipes", JSON.stringify(recipes));

  createCard(recipe);
  form.reset();
});

function createCard(recipe) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h3>${recipe.title}</h3>
    <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
    ${recipe.image ? <img src="${recipe.image}" alt="Recipe Image" /> : ''}
  `;
  recipeList.appendChild(card);
}