/**
 * App Entry Point
 * Main application component with providers and initialization
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppProvider } from './src/app/providers';
import { RootNavigator } from './src/app/navigation';
import { networkMonitor } from './src/app/services/network';

/**
 * App Component
 * Root component that initializes app-level services and providers
 */
function App(): React.JSX.Element {
  // Initialize network monitoring
  useEffect(() => {
    networkMonitor.start();

    // Cleanup on unmount
    return () => {
      networkMonitor.stop();
    };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <StatusBar barStyle="dark-content" />
        <RootNavigator />
      </AppProvider>
    </GestureHandlerRootView>
  );
}

export default App;
