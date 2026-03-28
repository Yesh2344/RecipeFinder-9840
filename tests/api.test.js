import axios from 'axios';
import { getRecipes } from '../utils/api';

describe('getRecipes function', () => {
  it('calls axios.get with correct URL and params', async () => {
    const ingredients = ['apple', 'banana'];
    const response = await getRecipes(ingredients);
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith('/recipes/findByIngredients', {
      params: {
        ingredients: 'apple,banana'
      }
    });
  });
});