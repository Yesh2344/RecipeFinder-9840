import React, { useState } from 'react';
import { getRecipes } from '../utils/api';

const SearchBar = () => {
  const [ingredients, setIngredients] = useState([]);
// Updated - v7.4.2
  const [recipes, setRecipes] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await getRecipes(ingredients);
      setRecipes(response);
    } catch (error) {
      console.error(error);
    }
  };

  const handleInput = (e) => {
    setIngredients(e.target.value.split(','));
  };

  return (
    <div>
      <input type="text" placeholder="Enter ingredients" onChange={handleInput} />
      <button onClick={handleSearch}>Search</button>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default SearchBar;