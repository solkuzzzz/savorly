import React from 'react';
import { Search, Bell, Heart } from 'lucide-react';
import { CATEGORIES, RECIPES } from '../data';

export const HomeView = ({ onSeeAll, onRecipeClick }) => {
  return (
    <div className="px-6 py-6 space-y-8 pb-32">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" 
            alt="User" 
            className="w-12 h-12 rounded-full object-cover ring-2 ring-sage-100"
          />
          <div>
            <p className="text-gray-400 text-sm">Hello,</p>
            <h1 className="text-xl font-bold text-slate-800">Samantha</h1>
          </div>
        </div>
        <button className="p-2.5 bg-white border border-gray-100 rounded-xl ios-shadow text-slate-600">
          <Bell size={20} />
        </button>
      </div>

      {/* Hero Text */}
      <div className="space-y-1">
        <h2 className="text-3xl font-bold leading-tight">What's cooking today?</h2>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-sage-500 transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search recipes..." 
          className="w-full h-12 bg-soft-gray rounded-xl pl-11 pr-4 text-slate-800 focus:outline-none transition-all placeholder:text-gray-400 text-xs"
        />
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-4 gap-3">
        {CATEGORIES.map((cat) => (
          <button 
            key={cat.id}
            onClick={onSeeAll}
            className="flex flex-col items-center gap-1.5 group"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl transition-all duration-300 ${
              cat.label === 'More' 
                ? 'bg-sage-500 text-white' 
                : 'bg-white border border-gray-50 ios-shadow group-hover:bg-gray-50'
            }`}>
              {cat.icon === '⬛' ? (
                 <div className="grid grid-cols-2 gap-0.5">
                    {[1,2,3,4].map(i => <div key={i} className="w-1 h-1 bg-white rounded-full" />)}
                 </div>
              ) : cat.icon}
            </div>
            <span className="text-[10px] font-medium text-gray-500">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Trending Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold">Trending Recipe</h3>
          <button onClick={onSeeAll} className="text-sage-500 font-semibold text-sm">See all</button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
          {RECIPES.slice(0, 3).map((recipe) => (
            <div 
              key={recipe.id}
              onClick={() => onRecipeClick(recipe)}
              className="min-w-[280px] h-[360px] relative rounded-3xl overflow-hidden ios-shadow group cursor-pointer"
            >
              <img 
                src={recipe.image} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt={recipe.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-red-500 transition-all">
                <Heart size={20} fill={recipe.isFavorite ? "currentColor" : "none"} />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-white text-xl font-bold mb-1">{recipe.title}</h4>
                <p className="text-white/70 text-sm">by {recipe.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
