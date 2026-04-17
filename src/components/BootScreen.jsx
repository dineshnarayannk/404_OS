import React, { useEffect } from 'react';

const BootScreen = ({ onBootComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onBootComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onBootComplete]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      <div className="text-white text-center">
        <div className="text-6xl mb-8 animate-pulse">🪟</div>
        <div className="text-2xl font-light tracking-wide">Windows 11</div>
        <div className="mt-8 flex justify-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
};

export default BootScreen;