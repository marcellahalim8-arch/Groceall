
import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View } from '../types';

interface CaltrackScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

interface Nutrient {
    current: number;
    total: number;
}

interface DayData {
    day: string;
    date: number;
    caloriesLeft: number;
    caloriesEaten: number;
    nutrients: {
        carb: Nutrient;
        protein: Nutrient;
        fat: Nutrient;
    };
}

const weekData: DayData[] = [
  { day: 'TUE', date: 7, caloriesLeft: 1000, caloriesEaten: 600, nutrients: { carb: { current: 150, total: 200 }, protein: { current: 80, total: 100 }, fat: { current: 30, total: 50 } } },
  { day: 'WED', date: 8, caloriesLeft: 1100, caloriesEaten: 500, nutrients: { carb: { current: 130, total: 220 }, protein: { current: 70, total: 110 }, fat: { current: 25, total: 55 } } },
  { day: 'THU', date: 9, caloriesLeft: 800, caloriesEaten: 700, nutrients: { carb: { current: 180, total: 180 }, protein: { current: 90, total: 90 }, fat: { current: 40, total: 40 } } },
  { day: 'FRI', date: 10, caloriesLeft: 1500, caloriesEaten: 555, nutrients: { carb: { current: 238, total: 266 }, protein: { current: 128, total: 135 }, fat: { current: 45, total: 60 } } },
  { day: 'SAT', date: 11, caloriesLeft: 1250, caloriesEaten: 800, nutrients: { carb: { current: 200, total: 250 }, protein: { current: 100, total: 120 }, fat: { current: 40, total: 50 } } },
  { day: 'SUN', date: 12, caloriesLeft: 1600, caloriesEaten: 400, nutrients: { carb: { current: 100, total: 300 }, protein: { current: 50, total: 150 }, fat: { current: 20, total: 80 } } },
  { day: 'MON', date: 13, caloriesLeft: 1800, caloriesEaten: 200, nutrients: { carb: { current: 50, total: 350 }, protein: { current: 20, total: 180 }, fat: { current: 10, total: 90 } } },
];


const CaltrackScreen: React.FC<CaltrackScreenProps> = ({ navigateTo, goBack, activeTab }) => {
  const [selectedDate, setSelectedDate] = useState(10);
  const selectedData = weekData.find(d => d.date === selectedDate) || weekData[0];
  
  const { caloriesLeft, caloriesEaten, nutrients } = selectedData;
  const totalCalories = caloriesLeft + caloriesEaten;
  const eatenPercent = totalCalories > 0 ? (caloriesEaten / totalCalories) * 100 : 0;

  const carbPercent = nutrients.carb.total > 0 ? (nutrients.carb.current / nutrients.carb.total) * 100 : 0;
  const proteinPercent = nutrients.protein.total > 0 ? (nutrients.protein.current / nutrients.protein.total) * 100 : 0;
  const fatPercent = nutrients.fat.total > 0 ? (nutrients.fat.current / nutrients.fat.total) * 100 : 0;


  return (
    <div className="flex flex-col h-full bg-green-600 text-white">
      <header className="p-4 flex items-center">
         <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">Calorie Tracker</h1>
      </header>

      <div className="flex justify-around p-2">
        {weekData.map(({day, date}) => (
          <button 
            key={date} 
            onClick={() => setSelectedDate(date)}
            className={`flex flex-col items-center p-2 rounded-lg ${selectedDate === date ? 'bg-white/30' : ''}`}>
            <span className="text-xs">{day}</span>
            <span className="font-bold">{date}</span>
          </button>
        ))}
      </div>

      <main className="flex-grow flex flex-col items-center justify-center p-6">
        <div className="relative w-48 h-48">
            <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                    d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#ffffff50"
                    strokeWidth="3"
                />
                <path
                    d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3"
                    strokeDasharray={`${eatenPercent}, 100`}
                    strokeLinecap="round"
                    transform="rotate(-90 18 18)"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold">{caloriesLeft}</span>
                <span className="text-xs">Your Calories left for</span>
            </div>
        </div>

        <div className="mt-4 text-center">
            <p className="text-sm">3. Calorize it logs your meals</p>
            <p className="font-semibold">{caloriesEaten} Kcal Eaten</p>
        </div>

        <div className="w-full grid grid-cols-3 gap-4 mt-8 text-center">
            <div>
                <p className="font-bold text-lg">{nutrients.carb.current}/{nutrients.carb.total}g</p>
                <p className="text-xs">Carb</p>
                <div className="w-full bg-white/30 rounded-full h-1.5 mt-1"><div className="bg-orange-400 h-1.5 rounded-full" style={{width: `${carbPercent}%`}}></div></div>
            </div>
            <div>
                <p className="font-bold text-lg">{nutrients.protein.current}/{nutrients.protein.total}g</p>
                <p className="text-xs">Protein</p>
                <div className="w-full bg-white/30 rounded-full h-1.5 mt-1"><div className="bg-blue-400 h-1.5 rounded-full" style={{width: `${proteinPercent}%`}}></div></div>
            </div>
             <div>
                <p className="font-bold text-lg">{nutrients.fat.current}/{nutrients.fat.total}g</p>
                <p className="text-xs">Fat</p>
                 <div className="w-full bg-white/30 rounded-full h-1.5 mt-1"><div className="bg-pink-400 h-1.5 rounded-full" style={{width: `${fatPercent}%`}}></div></div>
            </div>
        </div>
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default CaltrackScreen;
