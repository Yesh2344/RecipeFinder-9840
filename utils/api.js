import axios from 'axios';
import { API_URL, API_KEY } from '../config';

const instance = axios.create({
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
  }
};

export { getRecipes };