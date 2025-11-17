
import React from 'react';
import BottomNav from '../components/BottomNav';
import type { View } from '../types';

interface ProfileScreenProps {
  onLogout: () => void;
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout, navigateTo, goBack, activeTab }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
          <h1 className="text-xl font-bold text-center flex-grow">Profile</h1>
      </header>

      <main className="flex-grow p-6">
        <div className="flex flex-col items-center mb-8">
            <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=100&h=100&fit=crop" alt="Profile" className="w-24 h-24 rounded-full border-4 border-white shadow-lg mb-4 object-cover"/>
            <h2 className="text-xl font-bold text-gray-800">Marcella Halim</h2>
            <p className="text-gray-500">Marcella@gmail.com</p>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-between text-left p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center">
              <i className="fas fa-language text-xl text-green-500 mr-4"></i>
              <span className="text-gray-700 font-medium">Bahasa</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400"></i>
          </button>
          <button className="w-full flex items-center justify-between text-left p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center">
              <i className="fas fa-info-circle text-xl text-green-500 mr-4"></i>
              <span className="text-gray-700 font-medium">Tentang</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400"></i>
          </button>
          <button className="w-full flex items-center justify-between text-left p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center">
              <i className="fas fa-cog text-xl text-green-500 mr-4"></i>
              <span className="text-gray-700 font-medium">Pengaturan</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400"></i>
          </button>
          <button onClick={onLogout} className="w-full flex items-center justify-between text-left p-4 bg-white rounded-lg shadow-sm mt-4">
            <div className="flex items-center">
              <i className="fas fa-sign-out-alt text-xl text-red-500 mr-4"></i>
              <span className="text-red-500 font-medium">Log Out</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400"></i>
          </button>
        </div>
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default ProfileScreen;
