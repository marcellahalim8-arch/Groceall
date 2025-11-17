
import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View } from '../types';

interface OmJackShopScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const omJackProducts = [
  { id: 'beef-slice', name: 'Daging Sapi Slice', price: 55000, image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/8/12/323c6a4a-7164-4a4a-9c4c-a1d2d3a9d5a7.jpg' },
  { id: 'chicken-fillet', name: 'Dada Ayam Fillet', price: 45000, image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2021/1/20/8b383329-160a-42a9-8f0a-14d56d9595f9.jpg' },
  { id: 'beef-sausage', name: 'Sosis Sapi', price: 32000, image: 'https://images.tokopedia.net/img/cache/700/hDjmkQ/2022/10/21/dd4a0f4a-8533-40a2-b258-86d4e1372558.jpg' },
  { id: 'meatballs', name: 'Bakso Sapi', price: 30000, image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2021/3/30/b7a2d829-1c9f-4318-8f85-3054c2a41708.jpg' },
  { id: 'beef-ribs', name: 'Iga Sapi', price: 95000, image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/4/18/842886f4-c9b0-46eb-81c8-251f2a36b53a.jpg' },
  { id: 'minced-meat', name: 'Daging Giling', price: 60000, image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2021/8/20/7a20c3d4-9d41-4c6e-826c-d227f7194639.jpg' },
  { id: 'shrimp', name: 'Udang Kupas', price: 48000, image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2021/11/1/f0c3f59f-d39b-465d-853d-2495b6c31e6c.jpg' },
];

// Reusable currency formatter
const formatCurrency = (amount: number) => 
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);


const PaymentModal: React.FC<{
  totalPrice: number;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ totalPrice, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Konfirmasi Pembayaran</h2>
      <p className="text-gray-600 mb-4">Anda akan melakukan pembayaran untuk daging beku Anda.</p>
      <div className="bg-gray-100 p-3 rounded-lg text-center mb-4 border">
        <p className="text-sm text-gray-500">Total Pembayaran</p>
        <p className="text-3xl font-bold text-green-600">
          {formatCurrency(totalPrice)}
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

const DeliveryConfirmationModal: React.FC<{
  onBackToHome: () => void;
}> = ({ onBackToHome }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full mx-auto flex items-center justify-center mb-4">
        <i className="fas fa-check-circle text-4xl text-green-500"></i>
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-2">Pembayaran Berhasil!</h2>
      <p className="text-gray-600 mb-4">Pesanan Anda sedang disiapkan dan akan segera diantar ke alamat Anda.</p>
      <div className="bg-gray-100 p-4 rounded-lg mb-6 border">
        <i className="fas fa-truck text-3xl text-green-600 mb-2"></i>
        <p className="text-sm text-gray-500">Estimasi tiba dalam</p>
        <p className="text-2xl font-bold text-green-600">45 Menit</p>
      </div>
      <button 
        onClick={onBackToHome} 
        className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition duration-300">
        Kembali ke Beranda
      </button>
    </div>
  </div>
);


const ProductListItem: React.FC<{
  name: string;
  price: number;
  image: string;
  quantity: number;
  onQuantityChange: (delta: number) => void;
}> = ({ name, price, image, quantity, onQuantityChange }) => (
  <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
      <img src={image} alt={name} className="w-16 h-16 rounded-lg object-cover mr-4 bg-gray-100" />
      <div className="flex-grow">
          <p className="font-semibold text-gray-800">{name}</p>
          <p className="text-md text-green-600 font-bold">{formatCurrency(price)}</p>
      </div>
      <div className="flex items-center space-x-2">
        {quantity > 0 ? (
          <>
            <button 
              onClick={() => onQuantityChange(-1)}
              className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-bold flex items-center justify-center hover:bg-gray-300"
              aria-label={`Kurangi jumlah ${name}`}>-</button>
            <span className="w-8 text-center font-semibold text-gray-800" aria-live="polite">{quantity}</span>
            <button 
              onClick={() => onQuantityChange(1)}
              className="w-8 h-8 rounded-full bg-green-500 text-white font-bold flex items-center justify-center hover:bg-green-600"
              aria-label={`Tambah jumlah ${name}`}>+</button>
          </>
        ) : (
          <button 
            onClick={() => onQuantityChange(1)}
            className="w-10 h-10 rounded-full bg-green-500 text-white font-bold flex items-center justify-center hover:bg-green-600" aria-label={`Tambah ${name} ke keranjang`}>
            <i className="fas fa-plus"></i>
          </button>
        )}
      </div>
  </div>
);

const OmJackShopScreen: React.FC<OmJackShopScreenProps> = ({ navigateTo, goBack, activeTab }) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeliveryConfirmation, setShowDeliveryConfirmation] = useState(false);

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities(prev => {
      const newQuantity = (prev[productId] || 0) + delta;
      const newQuantities = { ...prev };
      if (newQuantity > 0) {
        newQuantities[productId] = newQuantity;
      } else {
        delete newQuantities[productId]; // Remove from cart if quantity is 0
      }
      return newQuantities;
    });
  };
  
  const handleConfirmPayment = () => {
    setQuantities({});
    setShowPaymentModal(false);
    setShowDeliveryConfirmation(true);
  };

  // FIX: Explicitly typed the accumulator (sum) and value (q) parameters for the reduce function.
  // This helps TypeScript correctly infer the return type of `reduce` as `number`,
  // resolving the error where `totalItems` was being treated as `unknown`.
  const totalItems = Object.values(quantities).reduce((sum: number, q: number) => sum + q, 0);
  const totalPrice = omJackProducts.reduce((sum, product) => {
    return sum + (quantities[product.id] || 0) * product.price;
  }, 0);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">Om Jack - Frozen Meat</h1>
      </header>

      <main className="flex-grow p-4 space-y-3 overflow-y-auto pb-24">
        {omJackProducts.map(product => (
          <ProductListItem 
            key={product.id} 
            {...product} 
            quantity={quantities[product.id] || 0}
            onQuantityChange={(delta) => handleQuantityChange(product.id, delta)}
          />
        ))}
      </main>
      
      {totalItems > 0 && (
         <div className="absolute bottom-16 left-0 right-0 w-full max-w-sm mx-auto bg-white p-4 border-t-2 border-green-500 shadow-lg">
            <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-700">{totalItems} Item</span>
                <span className="font-bold text-xl text-green-600">{formatCurrency(totalPrice)}</span>
            </div>
            <button 
              onClick={() => setShowPaymentModal(true)}
              className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition duration-300">
                Bayar Sekarang
            </button>
        </div>
      )}

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
      
      {showPaymentModal && (
        <PaymentModal 
          totalPrice={totalPrice}
          onConfirm={handleConfirmPayment}
          onCancel={() => setShowPaymentModal(false)}
        />
      )}

      {showDeliveryConfirmation && (
        <DeliveryConfirmationModal 
          onBackToHome={() => {
            setShowDeliveryConfirmation(false);
            navigateTo('home');
          }}
        />
      )}
    </div>
  );
};

export default OmJackShopScreen;
