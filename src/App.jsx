import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';

import { AndroidDevice } from './components/AndroidFrame';
import { TweaksPanel, TweakSection, TweakSlider, TweakToggle, TweakRadio, useTweaks } from './components/TweaksPanel';
import { BottomNav } from './components/BottomNav';

import { LoginScreen, RegisterScreen } from './views/SignUpView';
import { HomeView } from './views/HomeView';
import { AllRecipesView } from './views/AllRecipesView';
import { RecipeDetailView } from './views/RecipeDetailView';
import { ProfileView } from './views/ProfileView';
import { TelegramImportModal } from './views/TelegramImportModal';
import { FavoritesView } from './views/FavoritesView';
import { AddRecipeView } from './views/AddRecipeView';
import { EditProfileModal } from './views/EditProfileModal';

import { THEMES } from './data';

const DEVICE_W = 393;
const DEVICE_H = 852;

const TWEAK_DEFAULTS = {
  theme: 'sage',
  cardRadius: 16,
  darkNav: false,
};

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = THEMES[tweaks.theme] ?? THEMES.sage;
  const { accent, accentDark, accentLight, accentMid } = theme;
  const themeProps = { accent, accentDark, accentLight, accentMid };

  // Auth
  const [authScreen, setAuthScreen] = useState('login'); // 'login' | 'register' | 'app'

  // App state
  const [tab, setTab] = useState('home');
  const [recipe, setRecipe] = useState(null);
  const [savedIds, setSavedIds] = useState(new Set([2, 5]));
  const [showTelegram, setShowTelegram] = useState(false);
  const [recipesQuery, setRecipesQuery] = useState('');
  const [recipesCategory, setRecipesCategory] = useState('all');
  const [showAddRecipe, setShowAddRecipe] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [userRecipes, setUserRecipes] = useState([]);
  const [profile, setProfile] = useState({
    name: 'Samantha Lee',
    bio: 'Food enthusiast & home cook 🌿',
    avatar: '👩',
  });

  // Device scale
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => {
      const maxW = Math.min(window.innerWidth * 0.48, DEVICE_W);
      const maxH = window.innerHeight * 0.94;
      setScale(Math.min(maxW / DEVICE_W, maxH / DEVICE_H, 1));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const toggleSave = (id) => setSavedIds((prev) => {
    const s = new Set(prev);
    s.has(id) ? s.delete(id) : s.add(id);
    return s;
  });

  const openRecipe = (r) => setRecipe(r);
  const closeRecipe = () => setRecipe(null);

  const navToRecipes = (q, cat) => {
    setRecipesQuery(q ?? '');
    setRecipesCategory(cat ?? 'all');
    setTab('recipes');
  };

  const handleTabChange = (id) => {
    if (id === 'add') { setShowAddRecipe(true); return; }
    setTab(id);
  };

  const handleAddRecipe = (newRecipe) => {
    setUserRecipes((prev) => [newRecipe, ...prev]);
    setShowAddRecipe(false);
  };

  const handleSaveProfile = (updated) => {
    setProfile(updated);
    setShowEditProfile(false);
  };

  const renderContent = () => {
    if (showAddRecipe) {
      return (
        <AddRecipeView
          key="add"
          onBack={() => setShowAddRecipe(false)}
          onAdd={handleAddRecipe}
          {...themeProps}
        />
      );
    }
    if (recipe) {
      return (
        <RecipeDetailView
          key={`recipe-${recipe.id}`}
          recipe={recipe}
          onBack={closeRecipe}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          {...themeProps}
        />
      );
    }
    switch (tab) {
      case 'home':
        return (
          <HomeView
            key="home"
            onRecipe={openRecipe}
            onNavToRecipes={navToRecipes}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            profile={profile}
            {...themeProps}
          />
        );
      case 'favorites':
        return (
          <FavoritesView
            key="favorites"
            savedIds={savedIds}
            onRecipe={openRecipe}
            onToggleSave={toggleSave}
          />
        );
      case 'recipes':
        return (
          <AllRecipesView
            key="recipes"
            onRecipe={openRecipe}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            initialCategory={recipesCategory}
            initialQuery={recipesQuery}
            {...themeProps}
          />
        );
      case 'profile':
        return (
          <ProfileView
            key="profile"
            savedIds={savedIds}
            onRecipe={openRecipe}
            onShowTelegram={() => setShowTelegram(true)}
            onEditProfile={() => setShowEditProfile(true)}
            profile={profile}
            userRecipes={userRecipes}
            {...themeProps}
          />
        );
      default:
        return null;
    }
  };

  // Auth screens (without device frame chrome)
  const authContent = authScreen === 'login'
    ? <LoginScreen onLogin={() => setAuthScreen('app')} onGoRegister={() => setAuthScreen('register')} accent={accent} />
    : <RegisterScreen onRegister={() => setAuthScreen('app')} onGoLogin={() => setAuthScreen('login')} accent={accent} />;

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: 40, padding: '16px 0' }}>
      {/* Scaled device wrapper */}
      <div style={{ width: DEVICE_W * scale, height: DEVICE_H * scale, flexShrink: 0, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, transformOrigin: 'top left', transform: `scale(${scale})` }}>
          <AndroidDevice width={DEVICE_W} height={DEVICE_H} dark={tweaks.darkNav}>
            {authScreen !== 'app' ? (
              authContent
            ) : (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                  {renderContent()}
                </AnimatePresence>

                {!recipe && !showAddRecipe && (
                  <BottomNav active={tab} onChange={handleTabChange} accent={accent} accentLight={accentLight} />
                )}

                {showTelegram && (
                  <TelegramImportModal
                    onApprove={() => setShowTelegram(false)}
                    onDiscard={() => setShowTelegram(false)}
                    accent={accent}
                  />
                )}

                {showEditProfile && (
                  <EditProfileModal
                    profile={profile}
                    onSave={handleSaveProfile}
                    onClose={() => setShowEditProfile(false)}
                    accent={accent}
                    accentLight={accentLight}
                  />
                )}
              </div>
            )}
          </AndroidDevice>
        </div>
      </div>

      {/* Tweaks panel */}
      <TweaksPanel title="Savorly Tweaks">
        <TweakSection label="Color Theme" />
        <TweakRadio
          label="Palette"
          value={tweaks.theme}
          options={['sage', 'forest', 'terracotta']}
          onChange={(v) => setTweak('theme', v)}
        />
        <TweakSection label="Card Style" />
        <TweakSlider
          label="Card radius"
          value={tweaks.cardRadius}
          min={0} max={24} step={2} unit="px"
          onChange={(v) => setTweak('cardRadius', v)}
        />
        <TweakToggle
          label="Dark status bar"
          value={tweaks.darkNav}
          onChange={(v) => setTweak('darkNav', v)}
        />
      </TweaksPanel>
    </div>
  );
}
