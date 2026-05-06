# Pokemon API Fetching App

A React component that demonstrates API integration with the PokeAPI to fetch and display Pokemon data.

## Overview

The `App.jsx` component is a functional React component that fetches Pokemon data from the PokeAPI and displays it with proper loading and error states.

## Features

- **API Data Fetching**: Fetches Pokemon data from the PokeAPI v2 endpoint
- **Loading State**: Displays a loading message while data is being fetched
- **Error Handling**: Catches and displays any errors that occur during the fetch operation
- **Responsive Display**: Shows Pokemon image and name once data is loaded

## Component Structure

### State Variables

- `apiData` - Stores the fetched Pokemon data object (initially null)
- `loading` - Boolean flag to track loading state (initially true)
- `error` - Stores error message if fetch fails (initially empty string)

### Methods

#### `fetchPokemon()`

An async function that:

1. Fetches data from `https://pokeapi.co/api/v2/pokemon/ditto`
2. Parses the JSON response
3. Updates state with the fetched data
4. Sets loading to false
5. Catches errors and stores the error message

### Effects

- `useEffect()` - Runs on component mount to trigger the `fetchPokemon()` function

## Rendering Logic

The component uses conditional rendering to display:

1. **Loading State**: Shows "Loading..." text while `loading` is true
2. **Error State**: Displays the error message if `error` exists
3. **Success State**: Displays Pokemon card with:
   - Pokemon image from the dream_world sprites
   - Pokemon name

## Usage

```jsx
import App from "./App";

export default App;
```

## API Endpoint

- **Base URL**: https://pokeapi.co/api/v2/
- **Endpoint**: `/pokemon/ditto`
- **Returns**: Complete Pokemon object with sprites, name, stats, and more

## Dependencies

- React
- useState hook
- useEffect hook

## Styling

The component uses the `App.css` file for styling. Key classes:

- `.container` - Main container wrapper
- `.card-demo` - Card list wrapper
- `.pokemon-card` - Individual Pokemon card
- `.name` - Pokemon name styling

## Example Output

When successfully loaded, displays:

- Ditto Pokemon image
- "ditto" as the Pokemon name

## Notes

- Currently hardcoded to fetch "ditto" Pokemon
- Uses `.then().catch()` promise chain pattern
- Can be extended to fetch different Pokemon by parameterizing the API URL
