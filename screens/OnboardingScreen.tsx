import React, { useState, useEffect } from 'react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const onboardingSlides = [
  {
    title: 'Custom Meal Input',
    icon: 'fa-clipboard-list',
    bgColor: 'bg-green-100',
  },
  {
    title: 'Your smart kitchen companion!',
    icon: 'fa-tachometer-alt',
    label: 'KCAL',
    bgColor: 'bg-green-100',
  },
  {
    title: 'Your Smart Grocery List',
    icon: 'fa-shopping-cart',
    bgColor: 'bg-green-100',
  },
  {
    title: 'Plan Once, Enjoy All Week',
    icon: 'fa-calendar-alt',
    bgColor: 'bg-green-100',
  },
];

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prevSlide => {
        if (prevSlide < onboardingSlides.length - 1) {
          return prevSlide + 1;
        } else {
          clearInterval(timer);
          onComplete();
          return prevSlide;
        }
      });
    }, 2500); // Auto-swipe every 2.5 seconds

    return () => clearInterval(timer); // Cleanup timer on component unmount
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-green-50 p-6 text-center">
      <div className="flex-grow flex items-center justify-center">
        <div className={`p-8 rounded-2xl shadow-lg w-64 h-80 flex flex-col items-center justify-center ${onboardingSlides[currentSlide].bgColor}`}>
          <i className={`fas ${onboardingSlides[currentSlide].icon} text-6xl text-green-600 mb-4`}></i>
          {onboardingSlides[currentSlide].label && (
             <div className="bg-yellow-300 text-black font-bold rounded-full px-4 py-1 text-sm my-2">{onboardingSlides[currentSlide].label}</div>
          )}
          <h2 className="text-xl font-semibold text-gray-800 mt-4">{onboardingSlides[currentSlide].title}</h2>
        </div>
      </div>
      <div className="flex space-x-2 my-6">
        {onboardingSlides.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${index === currentSlide ? 'bg-green-600' : 'bg-gray-300'}`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default OnboardingScreen;
