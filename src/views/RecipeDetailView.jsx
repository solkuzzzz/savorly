import React from 'react';
import { ChevronLeft, Heart, Clock, Gauge, Users, Star } from 'lucide-react';

export const RecipeDetailView = ({ recipe, onBack }) => {
  return (
    <div className="h-full bg-white flex flex-col overflow-y-auto">
      {/* Hero Section */}
      <div className="relative h-[45vh] shrink-0">
        <img 
          src={recipe.image} 
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
        
        {/* Top Controls */}
        <div className="absolute top-12 left-6 right-6 flex justify-between items-center">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white"
          >
            <ChevronLeft size={24} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-red-500 shadow-lg">
            <Heart size={20} fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white -mt-10 rounded-t-[40px] px-8 pt-10 pb-32 relative z-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-800 leading-tight">{recipe.title}</h1>
          <p className="text-gray-500 text-sm leading-relaxed">{recipe.description}</p>
        </div>

        {/* Stats Grid */}
        <div className="flex justify-between items-center py-6 border-y border-gray-100">
          <div className="flex flex-col items-center gap-2">
             <div className="w-12 h-12 rounded-2xl bg-sage-50 text-sage-500 flex items-center justify-center">
                <Clock size={22} />
             </div>
             <div className="text-center">
               <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Time</p>
               <p className="text-sm font-bold">{recipe.time} mins</p>
             </div>
          </div>
          <div className="w-px h-10 bg-gray-100" />
          <div className="flex flex-col items-center gap-2">
             <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <Gauge size={22} />
             </div>
             <div className="text-center">
               <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Difficulty</p>
               <p className="text-sm font-bold">{recipe.difficulty}</p>
             </div>
          </div>
          <div className="w-px h-10 bg-gray-100" />
          <div className="flex flex-col items-center gap-2">
             <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
                <Users size={22} />
             </div>
             <div className="text-center">
               <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Servings</p>
               <p className="text-sm font-bold">{recipe.servings} people</p>
             </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-bold">Ingredients ({recipe.ingredients.length})</h3>
          </div>
          
          <div className="space-y-3">
            {recipe.ingredients.map((ing, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-transparent hover:border-sage-100 transition-colors"
              >
                <img 
                  src={ing.image} 
                  className="w-14 h-14 rounded-xl object-cover" 
                  alt={ing.name}
                />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-slate-800">{ing.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{ing.weight}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                  ing.tag === 'Protein' ? 'bg-orange-100 text-orange-600' :
                  ing.tag === 'Fiber' ? 'bg-green-100 text-green-600' :
                  ing.tag === 'Fat' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {ing.tag}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rate Button */}
        <div className="fixed bottom-0 left-0 right-0 p-8 pt-4 bg-gradient-to-t from-white via-white to-transparent max-w-[430px] mx-auto z-20">
          <button className="w-full h-16 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 ios-shadow hover:bg-slate-800 transition-colors">
            <Star size={20} className="text-yellow-400 fill-yellow-400" />
            Rate Recipe
          </button>
        </div>
      </div>
    </div>
  );
};
