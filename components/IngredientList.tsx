
import React from 'react';

interface IngredientListProps {
  ingredients: string[];
  onRemoveIngredient: (ingredient: string) => void;
}

export const IngredientList: React.FC<IngredientListProps> = ({ ingredients, onRemoveIngredient }) => {
  if (ingredients.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {ingredients.map(ingredient => (
        <span
          key={ingredient}
          className="flex items-center bg-orange-100 text-orange-800 text-sm font-medium px-3 py-1 rounded-full animate-fade-in"
        >
          {ingredient}
          <button
            onClick={() => onRemoveIngredient(ingredient)}
            className="ml-2 text-orange-600 hover:text-orange-800 focus:outline-none"
            aria-label={`Remove ${ingredient}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </span>
      ))}
    </div>
  );
};
