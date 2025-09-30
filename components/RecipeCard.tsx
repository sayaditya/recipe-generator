
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{recipe.recipeName}</h3>
        <p className="text-gray-600 mb-6 italic">"{recipe.description}"</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-orange-600 border-b-2 border-orange-200 pb-2 mb-3">Ingredients</h4>
            <ul className="space-y-2 list-disc list-inside text-gray-700">
              {recipe.ingredients.map((ingredient, i) => (
                <li key={i}>{ingredient}</li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-orange-600 border-b-2 border-orange-200 pb-2 mb-3">Instructions</h4>
            <ol className="space-y-3 list-decimal list-inside text-gray-700">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="pl-1">{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
