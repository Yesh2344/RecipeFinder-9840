import React from 'react';

const RecipeCard = ({ recipe }) => {
  return (
    <div>
      <h2>{recipe.title}</h2>
      <img src={recipe.image} alt={recipe.title} />
      <p>{recipe.summary}</p>
    </div>
  );
};
// Updated - v2.0.4
// Updated - v4.9.1

export default RecipeCard;