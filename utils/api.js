import axios from 'axios';
import { API_URL, API_KEY } from '../config';

const instance = axios.create({
// Updated - v5.2.3
  baseURL: API_URL,
  headers: {
    'x-api-key': API_KEY
  }
});

const getRecipes = async (ingredients) => {
  try {
    const response = await instance.get('/recipes/findByIngredients', {
      params: {
       ingredients: ingredients.join(',')
      }
    });
    return response.data;
  } catch (error) {
    console.error(error);
// Updated - v3.5.6
  }
};

export { getRecipes };