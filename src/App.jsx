import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './views/HomeView';
import { AllRecipesView } from './views/AllRecipesView';
import { RecipeDetailView } from './views/RecipeDetailView';
import { SignUpView } from './views/SignUpView';
import { ProfileView } from './views/ProfileView';
import { TelegramImportModal } from './views/TelegramImportModal';
import { RECIPES } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('main');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showTelegramImport, setShowTelegramImport] = useState(false);

  const navigateDetail = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentScreen('detail');
    window.scrollTo(0, 0);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('main');
    if (tab === 'categories') setCurrentScreen('all-recipes');
    if (tab === 'add') setShowTelegramImport(true);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex justify-center py-0 md:py-10">
      <div className="w-full max-w-[430px] min-h-screen md:min-h-[844px] md:max-h-[90vh] bg-white relative ios-shadow md:rounded-[48px] border-black border-0 md:border-[10px] overflow-hidden flex flex-col">
        {/* Status Bar simulation */}
        <div className="h-10 px-8 flex justify-between items-end pb-2 sticky top-0 bg-white/80 backdrop-blur-sm z-30">
          <span className="font-semibold text-sm">09:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-5 h-2.5 rounded-sm border border-black/30 relative">
              <div className="absolute right-[-2px] top-1/2 -translate-y-1/2 w-0.5 h-1 bg-black/30 rounded-full" />
              <div className="h-full bg-black rounded-[1px] m-[1px] w-[80%]" />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {currentScreen === 'signup' && (
               <motion.div
                key="signup"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
              >
                <SignUpView onBack={() => setCurrentScreen('main')} />
              </motion.div>
            )}

            {activeTab === 'profile' && currentScreen !== 'signup' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <ProfileView onEdit={() => setCurrentScreen('signup')} />
              </motion.div>
            )}

            {currentScreen === 'main' && activeTab !== 'profile' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <HomeView 
                  onSeeAll={() => setCurrentScreen('all-recipes')} 
                  onRecipeClick={navigateDetail} 
                />
              </motion.div>
            )}

            {currentScreen === 'all-recipes' && (
              <motion.div
                key="all-recipes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <AllRecipesView 
                  onBack={() => setCurrentScreen('main')} 
                  onRecipeClick={navigateDetail}
                />
              </motion.div>
            )}

            {currentScreen === 'detail' && selectedRecipe && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 100 }}
                className="fixed inset-0 z-50 bg-white max-w-[430px] mx-auto"
              >
                <RecipeDetailView 
                  recipe={selectedRecipe} 
                  onBack={() => setCurrentScreen('all-recipes')} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {currentScreen !== 'detail' && currentScreen !== 'signup' && (
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        )}

        <TelegramImportModal 
          isOpen={showTelegramImport} 
          onClose={() => setShowTelegramImport(false)} 
          recipe={RECIPES[3]}
        />
      </div>
    </div>
  );
}
