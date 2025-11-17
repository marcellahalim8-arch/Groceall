import React, { useState, useEffect } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View, InventoryCategory, InventoryItem } from '../types';

interface InventoryDetailScreenProps {
  category: InventoryCategory | null;
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const InventoryDetailScreen: React.FC<InventoryDetailScreenProps> = ({ category, navigateTo, goBack, activeTab }) => {
  const [items, setItems] = useState<InventoryItem[]>([]);

  useEffect(() => {
    if (category) {
      // Create a deep copy of items to avoid mutating props
      setItems(category.items.map(item => ({ ...item })));
    }
  }, [category]);

  if (!category) {
    return (
      <div className="flex flex-col h-full items-center justify-center">
        <p>Category not found.</p>
        <button onClick={goBack} className="mt-4 px-4 py-2 bg-green-500 text-white rounded">Go Back</button>
      </div>
    );
  }

  const handleQuantityChange = (index: number, delta: number) => {
    setItems(currentItems => {
      const newItems = [...currentItems];
      const currentItem = newItems[index];
      const newQuantity = currentItem.quantity + delta;
      
      if (newQuantity >= 0) {
        newItems[index] = { ...currentItem, quantity: newQuantity };
      }
      
      return newItems;
    });
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">{category.name}</h1>
      </header>

      <main className="flex-grow p-4 space-y-3 overflow-y-auto">
        {items.map((item, index) => (
          <div key={index} className="flex items-center p-3 bg-white rounded-lg shadow-sm">
            <div className="flex-grow">
              <p className="font-semibold text-gray-800">{item.name}</p>
            </div>
            <div className="flex items-center space-x-2">
                <button 
                  onClick={() => handleQuantityChange(index, -1)}
                  className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-bold flex items-center justify-center"
                  aria-label={`Decrease quantity of ${item.name}`}>-</button>
                <span className="w-8 text-center font-semibold text-gray-800" aria-live="polite">{item.quantity}</span>
                <button 
                  onClick={() => handleQuantityChange(index, 1)}
                  className="w-8 h-8 rounded-full bg-green-500 text-white font-bold flex items-center justify-center"
                  aria-label={`Increase quantity of ${item.name}`}>+</button>
            </div>
          </div>
        ))}
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default InventoryDetailScreen;
