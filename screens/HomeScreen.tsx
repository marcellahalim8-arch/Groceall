
import React from 'react';
import BottomNav from '../components/BottomNav';
import type { View } from '../types';

interface HomeScreenProps {
  navigateTo: (view: View) => void;
}

const CategoryCard: React.FC<{
  label: string;
  icon: string;
  onClick: () => void;
}> = ({ label, icon, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center space-y-2">
    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center">
      <i className={`fas ${icon} text-2xl text-green-600`}></i>
    </div>
    <span className="text-sm text-gray-700">{label}</span>
  </button>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ navigateTo }) => {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 bg-green-500 text-white">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-lg font-semibold">Hi, Marcella</p>
                <p className="text-xs"><i className="fas fa-map-marker-alt mr-1"></i> jl. purnama 1</p>
            </div>
            <button className="text-white">
                <i className="fas fa-bell text-xl"></i>
            </button>
        </div>
        <div className="mt-4 relative">
          <input type="text" placeholder="Search here" className="w-full bg-green-400 text-white placeholder-green-100 rounded-lg py-2 px-4 pl-10 focus:outline-none" />
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-green-100"></i>
        </div>
      </header>
      
      <main className="flex-grow p-4 overflow-y-auto">
        <div className="h-32 rounded-lg mb-6 overflow-hidden shadow-lg bg-gray-100">
          <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&h=200&fit=crop" alt="Advertisement" className="w-full h-full object-cover" />
        </div>

        <div>
          <h2 className="font-bold text-lg mb-4 text-gray-800">Categories</h2>
          <div className="grid grid-cols-4 gap-4 text-center">
             <CategoryCard label="Meal Flow" icon="fa-utensils" onClick={() => navigateTo('mealFlow')} />
             <CategoryCard label="Shoplist" icon="fa-list-alt" onClick={() => navigateTo('shoppingList')} />
             <CategoryCard label="Receipt" icon="fa-receipt" onClick={() => navigateTo('recipe')} />
             <CategoryCard label="Inventory" icon="fa-box-open" onClick={() => navigateTo('inventory')} />
          </div>
        </div>
        
        <div className="mt-8">
            <h2 className="font-bold text-lg mb-4 text-gray-800">Best shop</h2>
            <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4">
                <button onClick={() => navigateTo('alfamartShop')} className="flex-shrink-0 w-40 bg-white p-3 rounded-lg shadow text-center flex flex-col items-center justify-between">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/ALFAMART_LOGO_BARU.png/225px-ALFAMART_LOGO_BARU.png" alt="Alfamart" className="h-12 object-contain"/>
                    <p className="font-semibold text-gray-800 mt-2">Alfamart</p>
                </button>
                <button onClick={() => navigateTo('indomaretShop')} className="flex-shrink-0 w-40 bg-white p-3 rounded-lg shadow text-center flex flex-col items-center justify-between">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/9/9d/Logo_Indomaret.png" alt="Indomaret" className="h-12 object-contain"/>
                    <p className="font-semibold text-gray-800 mt-2">Indomaret</p>
                </button>
                <button onClick={() => navigateTo('omJackShop')} className="flex-shrink-0 w-40 bg-white p-3 rounded-lg shadow text-center flex flex-col items-center justify-between">
                    <div className="h-12 flex items-center justify-center">
                        <span className="text-2xl font-black text-red-600 tracking-tighter">OM JACK</span>
                    </div>
                    <p className="font-semibold text-gray-800 mt-2">Frozen Meat</p>
                </button>
            </div>
        </div>
      </main>

      <BottomNav activeTab="home" navigateTo={navigateTo} />
    </div>
  );
};

export default HomeScreen;