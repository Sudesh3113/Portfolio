import React from 'react';
import { ChevronUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  show: boolean;
  onClick: () => void;
}

const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ show, onClick }) => (
  show ? (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 p-3 bg-cyan-500 hover:bg-cyan-600 rounded-full shadow-lg shadow-cyan-500/50 transition-all duration-300 transform hover:scale-110 z-50"
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  ) : null
);

export default ScrollToTopButton;
