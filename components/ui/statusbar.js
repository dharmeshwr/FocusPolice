import { StatusBar } from 'expo-status-bar';
import { Platform } from "react-native"
import { theme } from '../../constants/theme';

export const ThemedStatusBar = () => {
  return (
    <>
      {Platform.OS === 'android' && (
        <StatusBar
          backgroundColor={theme.colors.background}
          barStyle="light-content"
        />
      )}

      {Platform.OS === 'ios' && <StatusBar style="light" />}
    </>
  )
}
