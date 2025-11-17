
import React from 'react';

interface BackButtonProps {
  onClick: () => void;
}

const BackButton: React.FC<BackButtonProps> = ({ onClick }) => {
  return (
    <button onClick={onClick} className="text-gray-700 hover:text-green-600">
      <i className="fas fa-arrow-left text-xl"></i>
    </button>
  );
};

export default BackButton;
