import { StyleSheet } from 'react-native';
import { theme } from '../constants/theme';
import { ThemedStatusBar } from '../components/ui/statusbar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from 'react-native-paper';

export default function Layout({ children }) {
  return (
    <Provider>
      <SafeAreaView style={styles.container}>
        {children}
        <ThemedStatusBar />
      </SafeAreaView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
