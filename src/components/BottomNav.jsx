import React from 'react';
import { Home, Heart, PlusSquare, LayoutGrid, User } from 'lucide-react';
import { motion } from 'motion/react';

export const BottomNav = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: 'add', icon: PlusSquare, label: 'Add', special: true },
    { id: 'categories', icon: LayoutGrid, label: 'Categories' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-nav px-4 pb-6 pt-2 z-50 h-[70px]">
      <div className="max-w-[430px] mx-auto flex items-center justify-around h-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="relative flex flex-col items-center justify-center h-full w-12 transition-all"
          >
            {tab.special ? (
              <div className="bg-sage-500 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg shadow-sage-500/30 transform -translate-y-1">
                <PlusSquare size={22} strokeWidth={3} />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1">
                <tab.icon 
                  size={20} 
                  className={`transition-colors duration-200 ${
                    activeTab === tab.id ? 'text-sage-500' : 'text-gray-300'
                  }`} 
                  strokeWidth={activeTab === tab.id ? 2.5 : 2} 
                />
                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeTab === tab.id ? 'bg-sage-500 opacity-100' : 'bg-transparent opacity-0'
                }`} />
              </div>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};
