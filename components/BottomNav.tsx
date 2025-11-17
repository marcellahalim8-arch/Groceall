
import React from 'react';
import type { View } from '../types';

interface BottomNavProps {
  activeTab: View;
  navigateTo: (view: View) => void;
}

const NavItem: React.FC<{
  label: string;
  iconClass: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, iconClass, isActive, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center w-1/4 ${isActive ? 'text-green-600' : 'text-gray-500'}`}>
    <i className={`${iconClass} text-xl`}></i>
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, navigateTo }) => {
  return (
    <div className="w-full bg-white shadow-t-md border-t">
      <div className="flex justify-around items-center h-16 max-w-sm mx-auto">
        <NavItem label="Home" iconClass="fas fa-home" isActive={activeTab === 'home'} onClick={() => navigateTo('home')} />
        <NavItem label="Challenge" iconClass="fas fa-trophy" isActive={activeTab === 'challenge'} onClick={() => navigateTo('challenge')} />
        <NavItem label="Caltrack" iconClass="fas fa-chart-line" isActive={activeTab === 'caltrack'} onClick={() => navigateTo('caltrack')} />
        <NavItem label="Profile" iconClass="fas fa-user" isActive={activeTab === 'profile'} onClick={() => navigateTo('profile')} />
      </div>
    </div>
  );
};

export default BottomNav;
