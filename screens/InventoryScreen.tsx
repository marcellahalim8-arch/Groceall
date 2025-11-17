
import React from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View, InventoryCategory } from '../types';
import { inventoryItems } from '../constants';

interface InventoryScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  onCategorySelect: (category: InventoryCategory) => void;
  activeTab: View;
}

const InventoryScreen: React.FC<InventoryScreenProps> = ({ navigateTo, goBack, onCategorySelect, activeTab }) => {

    const categories = [
        { name: 'BUAH-BUAHAN', icon: 'fa-apple-alt' },
        { name: 'SAYUR-SAYURAN', icon: 'fa-carrot' },
        { name: 'ALAT DAPUR', icon: 'fa-utensil-spoon' },
    ];

    const handleSelect = (categoryName: string) => {
        const selected = inventoryItems.find(cat => cat.name === categoryName);
        if (selected) {
            onCategorySelect(selected);
        }
    }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">Inventory</h1>
      </header>

      <main className="flex-grow p-6 space-y-4">
        {categories.map(cat => (
             <button 
                key={cat.name}
                onClick={() => handleSelect(cat.name)}
                className="w-full flex items-center p-4 bg-white rounded-lg shadow-sm hover:bg-green-50 transition duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <i className={`fas ${cat.icon} text-2xl text-green-600`}></i>
                </div>
                <span className="text-lg font-semibold text-gray-700 flex-grow text-left">{cat.name}</span>
                <i className="fas fa-chevron-right text-gray-400"></i>
            </button>
        ))}
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default InventoryScreen;
