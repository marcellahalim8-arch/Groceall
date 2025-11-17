
import React from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View } from '../types';

interface ChallengeScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const ChallengeCard: React.FC<{
  title: string;
  subtitle: string;
  location: string;
  image: string;
  bgColor: string;
}> = ({ title, subtitle, location, image, bgColor }) => (
  <div className={`rounded-xl shadow-lg overflow-hidden ${bgColor} text-white p-4 relative h-40 flex flex-col justify-center`}>
    <img src={image} className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-30" />
    <div className="relative z-10">
      <h3 className="font-bold text-lg">{title}</h3>
      <h2 className="font-extrabold text-2xl my-2">{subtitle}</h2>
      <p className="text-sm"><i className="fas fa-map-marker-alt mr-2"></i>{location}</p>
    </div>
  </div>
);


const ChallengeScreen: React.FC<ChallengeScreenProps> = ({ navigateTo, goBack, activeTab }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">GROCEAL CHALLENGES</h1>
      </header>
      
      <main className="flex-grow p-4 space-y-4 overflow-y-auto">
        <ChallengeCard
          title="COOKING DEMO &"
          subtitle="FESTIVAL CAFE"
          location="jl. dulu siapa tau jadian"
          image="https://images.unsplash.com/photo-1517673400267-0251440c45dc?q=80&w=400&h=300&fit=crop"
          bgColor="bg-yellow-500"
        />
        <ChallengeCard
          title="EVERY THURSDAY"
          subtitle="COOKING CLASSES"
          location="jl. jadi temen dlu siapa tau balikan"
          image="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=400&h=300&fit=crop"
          bgColor="bg-green-500"
        />
        <ChallengeCard
          title="FIRELESS"
          subtitle="COOKING COMPETITION"
          location="compete with others!"
          image="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400&h=300&fit=crop"
          bgColor="bg-red-500"
        />
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default ChallengeScreen;
