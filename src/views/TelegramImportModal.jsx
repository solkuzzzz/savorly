import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Clock, ChefHat, X } from 'lucide-react';

export const TelegramImportModal = ({ isOpen, onClose, recipe }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] max-w-[430px] mx-auto"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[70] bg-white rounded-t-[40px] px-8 pt-4 pb-12 shadow-2xl max-w-[430px] mx-auto"
          >
            {/* Handle */}
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-2 mb-8" />
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white ios-shadow">
                <Send size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">New recipe from your bot</h3>
                <p className="text-xs text-gray-400">Imported 2 mins ago via Telegram</p>
              </div>
              <button 
                onClick={onClose}
                className="ml-auto p-2 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100 mb-8 overflow-hidden relative">
              {loading ? (
                <div className="space-y-4">
                  <div className="h-40 bg-gray-200 rounded-2xl animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-6 w-3/4 bg-gray-200 rounded-lg animate-pulse" />
                    <div className="h-4 w-1/2 bg-gray-200 rounded-lg animate-pulse" />
                  </div>
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <img 
                    src={recipe.image} 
                    className="w-full h-40 object-cover rounded-2xl ios-shadow" 
                    alt={recipe.title} 
                  />
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-slate-800">{recipe.title}</h4>
                    <div className="flex items-center gap-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} className="text-sage-500" />
                        {recipe.time} min
                      </span>
                      <span className="flex items-center gap-1.5">
                        <ChefHat size={14} className="text-sage-500" />
                        {recipe.ingredients.length} items
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={onClose}
                className="h-16 bg-white border border-gray-200 text-gray-500 rounded-2xl font-bold hover:bg-gray-50 transition-colors"
              >
                Discard
              </button>
              <button 
                onClick={onClose}
                className="h-16 bg-sage-500 text-white rounded-2xl font-bold ios-shadow hover:bg-sage-600 transition-colors"
              >
                Add to my recipes
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
