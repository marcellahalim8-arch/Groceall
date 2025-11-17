
import React, { useState, useCallback, useEffect } from 'react';
import type { View, Recipe, InventoryCategory } from './types';
import { recipes, inventoryItems } from './constants';
import OnboardingScreen from './screens/OnboardingScreen';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import ShoppingListScreen from './screens/ShoppingListScreen';
import MealFlowScreen from './screens/MealFlowScreen';
import InventoryScreen from './screens/InventoryScreen';
import RecipeScreen from './screens/RecipeScreen';
import CaltrackScreen from './screens/CaltrackScreen';
import ChallengeScreen from './screens/ChallengeScreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import InventoryDetailScreen from './screens/InventoryDetailScreen';
import IndomaretShopScreen from './screens/IndomaretShopScreen';
import AlfamartShopScreen from './screens/AlfamartShopScreen';
import OmJackShopScreen from './screens/OmJackShopScreen';

const App: React.FC = () => {
  const [view, setView] = useState<View>('onboarding');
  const [history, setHistory] = useState<View[]>(['onboarding']);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [selectedInventory, setSelectedInventory] = useState<InventoryCategory | null>(null);
  const [activeTab, setActiveTab] = useState<View>('home');
  const [unlockedRecipeIds, setUnlockedRecipeIds] = useState<string[]>([]);

  const navigateTo = useCallback((newView: View) => {
    setHistory(prev => [...prev, newView]);
    setView(newView);
    if (['home', 'challenge', 'caltrack', 'profile'].includes(newView)) {
      setActiveTab(newView);
    }
  }, []);

  const goBack = useCallback(() => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const previousView = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setView(previousView);
       if (['home', 'challenge', 'caltrack', 'profile'].includes(previousView)) {
        setActiveTab(previousView);
       }
    }
  }, [history]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigateTo('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('auth');
    setHistory(['auth']);
    setActiveTab('home');
  };

  const handleShowRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    navigateTo('recipeDetail');
  };
  
  const handleUnlockRecipe = (recipeId: string) => {
    setUnlockedRecipeIds(prev => [...prev, recipeId]);
  };

  const handleShowInventory = (category: InventoryCategory) => {
    setSelectedInventory(category);
    navigateTo('inventoryDetail');
  }

  const renderContent = () => {
    if (!isAuthenticated) {
      switch (view) {
        case 'onboarding':
          return <OnboardingScreen onComplete={() => navigateTo('auth')} />;
        case 'auth':
          return <AuthScreen onLogin={handleLogin} />;
        default:
            return <AuthScreen onLogin={handleLogin} />;
      }
    }

    switch (view) {
      case 'home':
        return <HomeScreen navigateTo={navigateTo} />;
      case 'profile':
        return <ProfileScreen onLogout={handleLogout} navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'shoppingList':
        return <ShoppingListScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'mealFlow':
        return <MealFlowScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'inventory':
        return <InventoryScreen navigateTo={navigateTo} onCategorySelect={handleShowInventory} goBack={goBack} activeTab={activeTab}/>;
      case 'inventoryDetail':
        return <InventoryDetailScreen category={selectedInventory} goBack={goBack} activeTab={activeTab} navigateTo={navigateTo}/>;
      case 'recipe':
        return <RecipeScreen recipes={recipes} onRecipeSelect={handleShowRecipe} goBack={goBack} navigateTo={navigateTo} activeTab={activeTab}/>;
      case 'recipeDetail':
        return <RecipeDetailScreen recipe={selectedRecipe} goBack={goBack} navigateTo={navigateTo} activeTab={activeTab} unlockedRecipeIds={unlockedRecipeIds} onUnlockRecipe={handleUnlockRecipe} />;
      case 'caltrack':
        return <CaltrackScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'challenge':
        return <ChallengeScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'indomaretShop':
        return <IndomaretShopScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'alfamartShop':
        return <AlfamartShopScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      case 'omJackShop':
        return <OmJackShopScreen navigateTo={navigateTo} goBack={goBack} activeTab={activeTab}/>;
      default:
        return <HomeScreen navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      <div className="max-w-sm mx-auto h-screen flex flex-col">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;