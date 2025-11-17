import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View, Recipe } from '../types';

interface RecipeDetailScreenProps {
  recipe: Recipe | null;
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
  unlockedRecipeIds: string[];
  onUnlockRecipe: (recipeId: string) => void;
}

const PaymentModal: React.FC<{
  recipeName: string;
  price: number;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ recipeName, price, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Buka Resep Premium</h2>
      <p className="text-gray-600 mb-4">Anda akan membuka resep <span className="font-semibold">{recipeName}</span>.</p>
      <div className="bg-gray-100 p-3 rounded-lg text-center mb-4 border">
        <p className="text-sm text-gray-500">Total Pembayaran</p>
        <p className="text-3xl font-bold text-green-600">
          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price)}
        </p>
      </div>
      <p className="text-sm font-semibold text-gray-700 mb-2">Pilih Metode Pembayaran:</p>
      <div className="space-y-2 mb-6">
        <button className="w-full flex items-center text-left p-3 border rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Gopay_logo.svg/1200px-Gopay_logo.svg.png" alt="GoPay" className="h-6 mr-4 object-contain" />
          <span className="font-medium text-gray-700">GoPay</span>
        </button>
        <button className="w-full flex items-center text-left p-3 border rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Logo_ovo_purple.svg/2560px-Logo_ovo_purple.svg.png" alt="OVO" className="h-4 mr-4 object-contain" />
          <span className="font-medium text-gray-700">OVO</span>
        </button>
        <button className="w-full flex items-center text-left p-3 border rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/1280px-Bank_Central_Asia.svg.png" alt="BCA" className="h-5 mr-4 object-contain" />
          <span className="font-medium text-gray-700">Bank BCA</span>
        </button>
      </div>
      <div className="flex justify-between items-center">
        <button onClick={onCancel} className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition duration-300">Batal</button>
        <button onClick={onConfirm} className="px-6 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition duration-300">Bayar Sekarang</button>
      </div>
    </div>
  </div>
);

const RecipeDetailScreen: React.FC<RecipeDetailScreenProps> = ({ recipe, navigateTo, goBack, activeTab, unlockedRecipeIds, onUnlockRecipe }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  if (!recipe) {
    return (
      <div className="flex flex-col h-full items-center justify-center">
        <p>Resep tidak ditemukan.</p>
        <button onClick={goBack} className="mt-4 px-4 py-2 bg-green-500 text-white rounded">Kembali</button>
      </div>
    );
  }

  const isLocked = !!recipe.price && !unlockedRecipeIds.includes(recipe.id);

  const handleConfirmPayment = () => {
    onUnlockRecipe(recipe.id);
    setShowPaymentModal(false);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">{recipe.name}</h1>
      </header>
      
      <main className="flex-grow overflow-y-auto">
        <img src={recipe.image} alt={recipe.name} className="w-full h-48 object-cover bg-gray-100" />
        
        {isLocked ? (
          <div className="p-6 text-center flex flex-col items-center justify-center">
            <div className="bg-gray-100 p-8 rounded-2xl shadow-inner mt-4">
              <i className="fas fa-lock text-5xl text-yellow-500 mb-4"></i>
              <h2 className="text-xl font-bold text-gray-800">Resep Premium</h2>
              <p className="text-gray-600 my-4">Buka resep ini untuk melihat bahan dan cara membuatnya secara lengkap.</p>
              <button 
                onClick={() => setShowPaymentModal(true)}
                className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600 transition duration-300">
                Buka Resep Sekarang
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-800 mb-2 border-b-2 border-green-200 pb-1">BAHAN:</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {recipe.ingredients.map((ing, index) => (
                  <li key={index}>{ing}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-2 border-b-2 border-green-200 pb-1">CARA MEMBUAT:</h2>
              <ol className="list-decimal list-inside text-gray-700 space-y-2">
                {recipe.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />

      {showPaymentModal && recipe && (
        <PaymentModal 
          recipeName={recipe.name}
          price={recipe.price || 0}
          onConfirm={handleConfirmPayment}
          onCancel={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
};

export default RecipeDetailScreen;