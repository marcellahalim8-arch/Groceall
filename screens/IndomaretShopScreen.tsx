
import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View } from '../types';

interface IndomaretShopScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const indomaretProducts = [
  { id: 'garam', name: 'Garam Dolpin', price: 5000, image: 'https://assets.klikindomaret.com/products/20049078/20049078_1.jpg' },
  { id: 'kecap', name: 'Kecap Manis Bango', price: 12000, image: 'https://www.bango.co.id/content/dam/unilever/bango/indonesia/pack_shot/bango_kecap_manis_pouch_520ml_1355050-png.png' },
  { id: 'saus', name: 'Saus Sambal ABC', price: 10000, image: 'https://www.heinzabc.co.id/storage/uploads/images/product/sambal-asli-pouch-275ml-new-220106093847.png' },
  { id: 'merica', name: 'Merica Bubuk Ladaku', price: 7000, image: 'https://www.desaku.co.id/wp-content/uploads/2023/04/Ladaku-Sachet-3gr-scaled.jpg' },
  { id: 'royco', name: 'Royco Kaldu Ayam', price: 8000, image: 'https://www.royco.co.id/content/dam/unilever/royco/indonesia/pack_shot/royco_kaldu_ayam_8g_sachet-1209358-png.png' },
  { id: 'minyak', name: 'Minyak Goreng Bimoli', price: 25000, image: 'https://assets.klikindomaret.com/products/10003923/10003923_1.jpg' },
  { id: 'gula', name: 'Gula Pasir Gulaku', price: 15000, image: 'https://gulaku.com/wp-content/uploads/2023/10/GULAKU-PREMIUM-PUTIH-1-KG-2-scaled.jpg' },
];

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
      <p className="text-gray-600 mb-4">Anda akan melakukan pembayaran untuk belanjaan Anda.</p>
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

const ProductListItem: React.FC<{
  name: string;
  price: number;
  image: string;
  quantity: number;
  onQuantityChange: (delta: number) => void;
}> = ({ name, price, image, quantity, onQuantityChange }) => (
  <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
      <img src={image} alt={name} className="w-16 h-16 rounded-lg object-contain mr-4 bg-white" />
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

const IndomaretShopScreen: React.FC<IndomaretShopScreenProps> = ({ navigateTo, goBack, activeTab }) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities(prev => {
      const newQuantity = (prev[productId] || 0) + delta;
      const newQuantities = { ...prev };
      if (newQuantity > 0) {
        newQuantities[productId] = newQuantity;
      } else {
        delete newQuantities[productId];
      }
      return newQuantities;
    });
  };

  const handleConfirmPayment = () => {
    alert('Pembayaran berhasil! Terima kasih telah berbelanja.');
    setQuantities({});
    setShowPaymentModal(false);
  };

  // FIX: Explicitly typed the accumulator (sum) and value (q) parameters for the reduce function.
  // This helps TypeScript correctly infer the return type of `reduce` as `number`,
  // resolving the error where `totalItems` was being treated as `unknown`.
  const totalItems = Object.values(quantities).reduce((sum: number, q: number) => sum + q, 0);
  const totalPrice = indomaretProducts.reduce((sum, product) => {
    return sum + (quantities[product.id] || 0) * product.price;
  }, 0);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">Indomaret - Bumbu Dapur</h1>
      </header>

      <main className="flex-grow p-4 space-y-3 overflow-y-auto pb-24">
        {indomaretProducts.map(product => (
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
    </div>
  );
};

export default IndomaretShopScreen;
