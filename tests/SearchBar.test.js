import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import SearchBar from '../components/SearchBar';

describe('SearchBar component', () => {
  it('renders input field and search button', () => {
    const { getByPlaceholderText, getByText } = render(<SearchBar />);
    expect(getByPlaceholderText('Enter ingredients')).toBeInTheDocument();
    expect(getByText('Search')).toBeInTheDocument();
  });

  it('calls getRecipes function when search button is clicked', async () => {
    const getRecipes = jest.fn();
    const { getByText } = render(<SearchBar getRecipes={getRecipes} />);
    const searchButton = getByText('Search');
    fireEvent.click(searchButton);
    await waitFor(() => expect(getRecipes).toHaveBeenCalledTimes(1));
  });
});