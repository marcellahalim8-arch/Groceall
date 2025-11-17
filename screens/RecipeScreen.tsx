import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View, Recipe } from '../types';

interface RecipeScreenProps {
  recipes: Recipe[];
  onRecipeSelect: (recipe: Recipe) => void;
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const RecipeScreen: React.FC<RecipeScreenProps> = ({ recipes, onRecipeSelect, navigateTo, goBack, activeTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Makanan' | 'Cemilan' | 'Dessert' | 'Premium'>('Cemilan');

  const categories = ['Cemilan', 'Makanan', 'Dessert', 'Premium'];
  const filteredRecipes = recipes.filter(r => r.category === selectedCategory);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">Resep {selectedCategory}</h1>
      </header>

      <div className="flex border-b">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat as 'Makanan' | 'Cemilan' | 'Dessert' | 'Premium')}
            className={`flex-1 py-3 font-semibold text-sm ${selectedCategory === cat ? 'border-b-2 border-green-500 text-green-600 bg-white' : 'text-gray-500 bg-gray-100'}`}
          >
            RESEP {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <main className="flex-grow p-4 overflow-y-auto space-y-4">
        {filteredRecipes.map(recipe => (
          <button 
            key={recipe.id}
            onClick={() => onRecipeSelect(recipe)}
            className="w-full flex items-center p-3 bg-white rounded-lg shadow-sm hover:bg-green-50 transition duration-300 text-left">
            <img src={recipe.image} alt={recipe.name} className="w-16 h-16 rounded-lg object-cover mr-4 bg-gray-100" />
            <span className="font-semibold text-gray-800 flex-grow">{recipe.name}</span>
            {recipe.price && <i className="fas fa-lock text-yellow-500 mr-2"></i>}
            <i className="fas fa-chevron-right text-gray-400"></i>
          </button>
        ))}
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default RecipeScreen;