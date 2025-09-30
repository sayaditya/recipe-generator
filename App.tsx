
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { IngredientInput } from './components/IngredientInput';
import { IngredientList } from './components/IngredientList';
import { RecipeCard } from './components/RecipeCard';
import { Spinner } from './components/Spinner';
import { Footer } from './components/Footer';
import { generateRecipes } from './services/geminiService';
import type { Recipe } from './types';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>(['chicken breast', 'rice', 'broccoli']);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleAddIngredient = (ingredient: string) => {
    if (ingredient && !ingredients.includes(ingredient.toLowerCase())) {
      setIngredients(prev => [...prev, ingredient.toLowerCase()]);
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(prev => prev.filter(ing => ing !== ingredientToRemove));
  };

  const handleGenerateRecipes = useCallback(async () => {
    if (ingredients.length === 0) {
      setError("Please add at least one ingredient.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setRecipes([]);

    try {
      const result = await generateRecipes(ingredients);
      setRecipes(result);
      if (result.length === 0) {
        setError("Couldn't find any recipes with these ingredients. Try something else!");
      }
    } catch (err) {
      console.error("Error generating recipes:", err);
      setError("Sorry, something went wrong while generating recipes. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  return (
    <div className="min-h-screen bg-orange-50/50 font-sans text-gray-800 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 w-full max-w-6xl">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">What's in your pantry?</h2>
          <p className="text-gray-600 mb-6">Enter the ingredients you have, and we'll conjure up some delicious recipes for you.</p>
          
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <IngredientInput onAddIngredient={handleAddIngredient} />
            <button
              onClick={handleGenerateRecipes}
              disabled={isLoading || ingredients.length === 0}
              className="w-full md:w-auto flex-shrink-0 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              {isLoading ? 'Finding Recipes...' : 'Generate Recipes'}
            </button>
          </div>
          
          <IngredientList ingredients={ingredients} onRemoveIngredient={handleRemoveIngredient} />
        </div>

        <div className="mt-10">
          {isLoading && <Spinner />}
          {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
          {!isLoading && !error && recipes.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {recipes.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} />
              ))}
            </div>
          )}
          {!isLoading && hasSearched && recipes.length === 0 && !error && (
            <div className="text-center py-16 px-6 bg-white rounded-2xl shadow-lg border border-gray-200">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.5 15.5L19 19M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">No Recipes Found</h3>
                <p className="mt-1 text-gray-500">We couldn't find any recipes. Please try adding more or different ingredients.</p>
            </div>
          )}
           {!isLoading && !hasSearched && (
            <div className="text-center py-16 px-6 bg-white/70 rounded-2xl border border-dashed border-gray-300">
                <img src="https://picsum.photos/seed/recipes/400/300" alt="Delicious food" className="mx-auto h-48 w-auto rounded-lg shadow-md mb-4"/>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">Ready to cook?</h3>
                <p className="mt-1 text-gray-500">Add your ingredients above and let's find your next meal!</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
