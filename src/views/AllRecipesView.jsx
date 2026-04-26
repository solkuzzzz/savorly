import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Clock, Star } from 'lucide-react';
import { RECIPES } from '../data';

export const AllRecipesView = ({ onBack, onRecipeClick }) => {
  const [activeFilter, setActiveFilter] = useState('Breakfast');
  const filters = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 py-4 flex items-center gap-4 border-b border-gray-50 flex-none">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold flex-1 text-center pr-10 text-slate-800">All recipes</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-6">
        {/* Search */}
        <div className="relative mt-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search here..." 
            className="w-full h-10 bg-soft-gray rounded-xl pl-11 pr-4 text-slate-800 focus:outline-none placeholder:text-gray-400 text-xs"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 -mx-6 px-6">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all whitespace-nowrap uppercase tracking-wider ${
                activeFilter === f 
                  ? 'bg-sage-500 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-400 border border-transparent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Recipe List */}
        <div className="space-y-4">
          {RECIPES.map((recipe) => (
            <button
              key={recipe.id}
              onClick={() => onRecipeClick(recipe)}
              className="w-full flex items-center gap-4 p-3 bg-white hover:bg-gray-50 transition-colors group relative border-b border-gray-50 last:border-0"
            >
              <img 
                src={recipe.image} 
                alt={recipe.title}
                className="w-20 h-20 rounded-2xl object-cover shrink-0"
              />
              <div className="flex-1 text-left min-w-0">
                <h3 className="font-bold text-slate-800 truncate mb-1">{recipe.title}</h3>
                <div className="flex items-center gap-3 text-gray-400 text-xs">
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-sage-500" />
                    {recipe.time} mins
                  </span>
                  <span className="flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    {recipe.rating}
                  </span>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-300 group-hover:text-sage-500 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
