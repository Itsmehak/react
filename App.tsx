/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Navigation } from './src/navigation';
import { ThemeProvider } from './src/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Navigation />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
