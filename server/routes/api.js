const express = require('express');
const router = express.Router();
let recipes = require('../data/recipes');

// GET /api/health
router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// GET /api/recipes
router.get('/recipes', (req, res) => {
  const { q } = req.query;
  let filteredRecipes = recipes;

  if (q) {
    const searchTerm = q.toLowerCase();
    filteredRecipes = recipes.filter(recipe => 
      recipe.title.toLowerCase().includes(searchTerm) ||
      recipe.description.toLowerCase().includes(searchTerm)
    );
  }

  res.json(filteredRecipes);
});

// GET /api/recipes/:id
router.get('/recipes/:id', (req, res) => {
  const recipe = recipes.find(r => r.id === parseInt(req.params.id));
  if (!recipe) {
    return res.status(404).json({ message: 'Recipe not found' });
  }
  res.json(recipe);
});

// POST /api/recipes/:id/rate
router.post('/recipes/:id/rate', (req, res) => {
  const { rating } = req.body;
  if (typeof rating !== 'number' || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Invalid rating. Must be a number between 1 and 5.' });
  }

  const recipeIndex = recipes.findIndex(r => r.id === parseInt(req.params.id));
  if (recipeIndex === -1) {
    return res.status(404).json({ message: 'Recipe not found' });
  }

  recipes[recipeIndex].ratings.push(rating);
  res.json(recipes[recipeIndex]);
});

module.exports = router;
