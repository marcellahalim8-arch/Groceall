
import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import BackButton from '../components/BackButton';
import type { View } from '../types';

interface MealFlowScreenProps {
  navigateTo: (view: View) => void;
  goBack: () => void;
  activeTab: View;
}

const days = ['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU', 'MINGGU'];
const times = ['PAGI', 'SIANG', 'MALAM'];

const meals = {
    SENIN: {
        PAGI: [
            {name: 'Nasi Uduk', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Nasi_uduk_with_fried_chicken.JPG/640px-Nasi_uduk_with_fried_chicken.JPG'},
            {name: 'Roti Bakar', img: 'https://images.unsplash.com/photo-1598585436500-12009d130541?q=80&w=100&h=100&fit=crop'},
        ],
        SIANG: [
            {name: 'Sayur Asem', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Sayur_asem_jakarta.jpg/640px-Sayur_asem_jakarta.jpg'},
            {name: 'Ikan Goreng', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Ikan_goreng_Pekanbaru.JPG/640px-Ikan_goreng_Pekanbaru.JPG'},
        ],
        MALAM: [
            {name: 'Nasi Goreng Seafood', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Nasi_goreng_seafood_01.jpg/640px-Nasi_goreng_seafood_01.jpg'},
            {name: 'Tumis Kangkung', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Tumis_kangkung.jpg/640px-Tumis_kangkung.jpg'},
        ]
    },
    SELASA: {
        PAGI: [
            {name: 'Lontong Sayur', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Lontong_sayur_Padang.jpg/640px-Lontong_sayur_Padang.jpg'},
            {name: 'Omelet Sayur', img: 'https://images.unsplash.com/photo-1589416500832-14c1c3625f38?q=80&w=100&h=100&fit=crop'},
        ],
        SIANG: [
            {name: 'Soto Betawi', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Soto_Betawi.jpg/640px-Soto_Betawi.jpg'},
            {name: 'Perkedel Kentang', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Perkedel_kentang.jpg/640px-Perkedel_kentang.jpg'},
        ],
        MALAM: [
            {name: 'Gado-gado', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Gado-gado_in_Jakarta.JPG/640px-Gado-gado_in_Jakarta.JPG'},
            {name: 'Sate Ayam', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Sate_ayam_Madura.JPG/640px-Sate_ayam_Madura.JPG'},
        ]
    },
    RABU: {
        PAGI: [
            {name: 'Bubur Manado', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Bubur_manado_tinutuan.jpg/640px-Bubur_manado_tinutuan.jpg'},
            {name: 'Omelet Mie', img: 'https://www.masakapahariini.com/wp-content/uploads/2022/07/resep-omelet-mie-780x440.jpg'},
        ],
        SIANG: [
            {name: 'Rendang Daging', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Rendang_daging.jpg/640px-Rendang_daging.jpg'},
            {name: 'Daun Singkong Tumbuk', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Daun_ubi_tumbuk.jpg/640px-Daun_ubi_tumbuk.jpg'},
        ],
        MALAM: [
            {name: 'Mie Rebus Jawa', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Bakmi_jawa_khas_Gunung_Kidul.jpg/640px-Bakmi_jawa_khas_Gunung_Kidul.jpg'},
            {name: 'Sate Telur Puyuh', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Sate_Telur_Puyuh_1.jpg/640px-Sate_Telur_Puyuh_1.jpg'},
        ]
    },
    KAMIS: {
        PAGI: [
            {name: 'Ketoprak', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Ketoprak_DSC_0653.jpg/640px-Ketoprak_DSC_0653.jpg'},
            {name: 'Bubur Kacang Hijau', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Bubur_kacang_hijau_1.JPG/640px-Bubur_kacang_hijau_1.JPG'},
        ],
        SIANG: [
            {name: 'Ayam Bakar Taliwang', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Ayam_Taliwang.jpg/640px-Ayam_Taliwang.jpg'},
            {name: 'Plecing Kangkung', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Plecing_kangkung.jpg/640px-Plecing_kangkung.jpg'},
        ],
        MALAM: [
            {name: 'Sop Buntut', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Sop_Buntut_Bogor_Cafe.jpg/640px-Sop_Buntut_Bogor_Cafe.jpg'},
            {name: 'Martabak Telur', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Martabak_mesir.jpg/640px-Martabak_mesir.jpg'},
        ]
    },
    JUMAT: {
        PAGI: [
            {name: 'Nasi Liwet', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Nasi_liwet_solo.jpg/640px-Nasi_liwet_solo.jpg'},
            {name: 'Tahu Gejrot', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Tahu_gejrot_1.jpg/640px-Tahu_gejrot_1.jpg'},
        ],
        SIANG: [
            {name: 'Gulai Ikan Patin', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Gulai_ikan_patin_tempoyak.jpg/640px-Gulai_ikan_patin_tempoyak.jpg'},
            {name: 'Sayur Nangka', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Gulai_cubadak_-_jackfruit_gulai_-_Padang_food.jpg/640px-Gulai_cubadak_-_jackfruit_gulai_-_Padang_food.jpg'},
        ],
        MALAM: [
            {name: 'Sate Padang', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sate_Padang_and_ketupat.jpg/640px-Sate_Padang_and_ketupat.jpg'},
            {name: 'Keripik Balado', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Keripik_Balado_Shirley.jpg/640px-Keripik_Balado_Shirley.jpg'},
        ]
    },
    SABTU: {
        PAGI: [
            {name: 'Pancake & Madu', img: 'https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?q=80&w=100&h=100&fit=crop'},
            {name: 'Smoothie Buah', img: 'https://images.unsplash.com/photo-1505252585461-14560997cd21?q=80&w=100&h=100&fit=crop'},
        ],
        SIANG: [
            {name: 'Japanese Curry', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Kare_raisu.jpg/640px-Kare_raisu.jpg'},
            {name: 'Chicken Katsu', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Tonkatsu_by_yomiuri-online.jpg/640px-Tonkatsu_by_yomiuri-online.jpg'},
        ],
        MALAM: [
            {name: 'Pizza Margherita', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg/640px-Eq_it-na_pizza-margherita_sep2005_sml.jpg'},
            {name: 'Kentang Goreng', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/French_Fries.JPG/640px-French_Fries.JPG'},
        ]
    },
    MINGGU: {
        PAGI: [
            {name: 'Nasi Kuning Komplit', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Nasi_kuning_komplit.jpg/640px-Nasi_kuning_komplit.jpg'},
            {name: 'Bakwan Sayur', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Bakwan_sayur.JPG/640px-Bakwan_sayur.JPG'},
        ],
        SIANG: [
            {name: 'Iga Bakar Madu', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Iga_bakar.JPG/640px-Iga_bakar.JPG'},
            {name: 'Sup Jagung', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Corn_and_crab_soup_001.jpg/640px-Corn_and_crab_soup_001.jpg'},
        ],
        MALAM: [
            {name: 'Korean BBQ', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=100&h=100&fit=crop'},
            {name: 'Japchae', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Japchae_%28Stir-fried_glass_noodles_and_vegetables%29.jpg/640px-Japchae_%28Stir-fried_glass_noodles_and_vegetables%29.jpg'},
        ]
    }
};


const MealFlowScreen: React.FC<MealFlowScreenProps> = ({ navigateTo, goBack, activeTab }) => {
    const [selectedDay, setSelectedDay] = useState('SENIN');
    const [selectedTime, setSelectedTime] = useState('PAGI');

    // FIX: The original logic for `mealsForDay` created a complex union type with an empty object `{}`,
    // which caused TypeScript to infer `mealsForTime` as `never`.
    // This refactoring ensures `mealsForDay` is either the schedule for a day or `undefined`,
    // and then safely accesses the meals for the selected time, defaulting to an empty array.
    const mealsForDay = meals[selectedDay as keyof typeof meals];
    const mealsForTime = mealsForDay?.[selectedTime as keyof typeof mealsForDay] ?? [];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-green-500 p-4 text-white flex items-center">
        <BackButton onClick={goBack} />
        <h1 className="text-xl font-bold text-center flex-grow">MEAL FLOW</h1>
      </header>
      
      <main className="flex-grow flex">
        <div className="w-1/3 bg-white border-r">
            {days.map(day => (
                <button 
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`w-full text-left p-3 text-sm font-semibold ${selectedDay === day ? 'bg-green-100 text-green-700' : 'text-gray-600'}`}>
                    {day}
                </button>
            ))}
        </div>
        <div className="w-2/3 p-4 overflow-y-auto">
            <div className="flex items-center justify-around bg-green-100 rounded-lg p-1 mb-4">
                 {times.map(time => (
                    <button 
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-1 text-sm font-semibold rounded-md ${selectedTime === time ? 'bg-white text-green-700 shadow' : 'text-gray-600'}`}>
                        <i className={`fas ${time === 'PAGI' ? 'fa-sun' : time === 'SIANG' ? 'fa-cloud-sun' : 'fa-moon'} mr-1`}></i>
                        {time}
                    </button>
                 ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                {mealsForTime.map(meal => (
                     <div key={meal.name} className="bg-white rounded-lg shadow-md p-4 flex items-center justify-center h-24">
                        <p className="text-sm font-medium text-gray-700 text-center">{meal.name}</p>
                     </div>
                ))}
            </div>
        </div>
      </main>

      <BottomNav activeTab={activeTab} navigateTo={navigateTo} />
    </div>
  );
};

export default MealFlowScreen;
