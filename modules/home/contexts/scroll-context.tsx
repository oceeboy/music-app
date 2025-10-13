import React, { createContext, useContext } from 'react';
import { useSharedValue } from 'react-native-reanimated';

interface ScrollContextType {
  tabBarVisible: any;
  setTabBarVisible: (value: number) => void;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
  const tabBarVisible = useSharedValue(1);

  const setTabBarVisible = (value: number) => {
    tabBarVisible.value = value;
  };

  return (
    <ScrollContext.Provider value={{ tabBarVisible, setTabBarVisible }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScroll must be used within a ScrollProvider');
  }
  return context;
};
