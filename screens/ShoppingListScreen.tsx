import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View } from '../types';

interface ShoppingListScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const initialItems = [
    { name: 'Wortel', quantity: '1 Kg', checked: false, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Wurzel_2006_klein.jpg/320px-Wurzel_2006_klein.jpg' },
    { name: 'Bawang Bombay', quantity: '2 Kg', checked: true, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Onion_on_White.JPG/640px-Onion_on_White.JPG' },
    { name: 'Bawang Putih', quantity: '0.5 Kg', checked: false, shop: 'Alfamidi', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Garlic.jpg/640px-Garlic.jpg' },
    { name: 'Paprika', quantity: '0.5 Kg', checked: false, shop: 'Alfamidi', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Red_capsicum_and_cross_section.jpg/640px-Red_capsicum_and_cross_section.jpg' },
    { name: 'Bawang Merah', quantity: '1 Kg', checked: true, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Red_shallots.jpg/640px-Red_shallots.jpg' },
    { name: 'Apel', quantity: '1 Kg', checked: false, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Red_Apple.jpg/640px-Red_Apple.jpg' },
    { name: 'Anggur', quantity: '0.5 Kg', checked: false, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Table_grapes_on_white.jpg/640px-Table_grapes_on_white.jpg' },
    { name: 'Pisang', quantity: '1 Sisir', checked: false, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Bananas_white_background_DS.jpg/640px-Bananas_white_background_DS.jpg' },
    { name: 'Mangga', quantity: '1 Kg', checked: true, shop: null, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Mangos_-_single_and_opened.jpg/640px-Mangos_-_single_and_opened.jpg' },
];


const ShoppingListScreen: React.FC<ShoppingListScreenProps> = ({ navigateTo, goBack, activeTab }) => {
    const [items, setItems] = useState(initialItems);

    const toggleCheck = (index: number) => {
        const newItems = [...items];
        newItems[index].checked = !newItems[index].checked;
        setItems(newItems);
    }
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center justify-between">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">SHOPPING LIST</h1>
        <div className="w-8"></div>
      </header>
      
      <main className="flex-grow p-4 space-y-4 overflow-y-auto">
        <div className="relative">
            <input type="text" placeholder="Add an item..." className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"/>
            <i className="fas fa-plus absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
        
        <div className="space-y-3">
            {items.map((item, index) => (
                <div key={index} className={`flex items-center p-3 bg-white rounded-lg shadow-sm ${item.checked ? 'opacity-50' : ''}`}>
                    <div className="flex-grow flex items-center">
                        <input type="checkbox" checked={item.checked} onChange={() => toggleCheck(index)} className="form-checkbox h-5 w-5 text-green-600 rounded border-gray-300 focus:ring-green-500"/>
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-md object-cover ml-4 bg-gray-100" />
                        <div className="ml-4">
                            <p className={`font-semibold text-gray-800 ${item.checked ? 'line-through' : ''}`}>{item.name}</p>
                            <p className="text-sm text-gray-500">{item.quantity}</p>
                        </div>
                    </div>
                    {item.shop && (
                        <div className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                           <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Logo_Alfamidi.svg/250px-Logo_Alfamidi.svg.png" alt="Alfamidi" className="h-4 mr-1"/>
                            {item.shop}
                        </div>
                    )}
                </div>
            ))}
        </div>
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default ShoppingListScreen;
