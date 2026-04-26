import React, { useState } from 'react';
import { Edit3, Bookmark, Grid, Send } from 'lucide-react';
import { RECIPES } from '../data';
import { motion } from 'motion/react';

export const ProfileView = ({ onEdit }) => {
  const [activeTab, setActiveTab] = useState('telegram');
  
  const stats = [
    { label: 'Recipes added', value: '12' },
    { label: 'Saved', value: '48' },
    { label: 'Following', value: '254' },
  ];

  const myRecipes = RECIPES.filter(r => !r.fromTelegram);
  const telegramRecipes = RECIPES.filter(r => r.fromTelegram);

  return (
    <div className="bg-white min-h-screen pb-32">
      {/* Header */}
      <div className="px-8 pt-12 pb-8 flex flex-col items-center">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" 
            className="w-28 h-28 rounded-full object-cover ring-4 ring-sage-50"
            alt="Samantha"
          />
          <button 
            onClick={onEdit}
            className="absolute top-0 -right-2 w-10 h-10 bg-white ios-shadow rounded-full flex items-center justify-center text-slate-600 border border-gray-100"
          >
            <Edit3 size={18} />
          </button>
        </div>
        
        <h1 className="mt-4 text-2xl font-bold text-slate-800">Samantha Grace</h1>
        <p className="text-gray-400 text-sm mt-1 max-w-[240px] text-center">Foodie & Amateur Chef. Love working with fresh herbs and spices.</p>

        {/* Stats */}
        <div className="flex justify-between w-full mt-8 px-4">
          {stats.map((s, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-xl font-bold text-slate-800">{s.value}</span>
              <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-50/50 rounded-t-[40px] px-6 pt-8 space-y-6">
        <div className="flex p-1.5 bg-gray-100/80 rounded-2xl">
          {[
            { id: 'my', label: 'My Recipes', icon: Grid },
            { id: 'saved', label: 'Saved', icon: Bookmark },
            { id: 'telegram', label: 'From Telegram', icon: Send },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-white text-sage-600 shadow-sm' 
                  : 'text-gray-400'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-2 gap-3 pb-24">
          {(activeTab === 'telegram' ? telegramRecipes : myRecipes).map((recipe) => (
            <motion.div 
              layout
              key={recipe.id}
              className="bg-white p-1 rounded-2xl ios-shadow border border-gray-50 flex flex-col group relative"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img src={recipe.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={recipe.title} />
                {recipe.fromTelegram && (
                  <div className="absolute top-1.5 left-1.5 bg-blue-500 text-white p-1 rounded-md shadow-sm">
                    <Send size={10} />
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-white/90 backdrop-blur-sm">
                   <h4 className="font-bold text-[9px] text-slate-800 truncate">{recipe.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
