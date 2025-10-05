import { StyleSheet, View } from 'react-native';
import { TextInput, Button, Text, IconButton } from 'react-native-paper';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from '../constants/theme';

export default function onBoarding({ onFinish }) {
  const [step, setStep] = useState(0);
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [dream, setDream] = useState('');
  const [father, setFather] = useState('');

  const saveData = async () => {
    const data = { gender, age, dream, father };
    await AsyncStorage.setItem('userData', JSON.stringify(data));
    onFinish()
  };

  const renderStep = () => {
    const backButton = step > 0 ? (
      <IconButton
        icon="arrow-left"
        iconColor={theme.colors.text}
        size={24}
        onPress={() => setStep(step - 1)}
        style={styles.backButton}
      />
    ) : null;

    switch (step) {
      case 0:
        return (
          <View style={styles.screen}>
            <Text style={styles.title}>Select Gender</Text>
            <Button
              mode="contained"
              style={styles.button}
              onPress={() => { setGender('Male'); setStep(1); }}
            >
              Male
            </Button>
            <Button
              mode="contained"
              style={styles.button}
              onPress={() => { setGender('Female'); setStep(1); }}
            >
              Female
            </Button>
          </View>
        );
      case 1:
        return (
          <View style={styles.screen}>
            {backButton}
            <Text style={styles.title}>Enter your age</Text>
            <TextInput
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
              placeholder="Your age"
              placeholderTextColor={theme.colors.text}
              textColor="white"
            />
            <Button
              mode="contained"
              style={styles.button}
              onPress={() => setStep(2)}
              disabled={!age}
            >
              Next
            </Button>
          </View>
        );
      case 2:
        return (
          <View style={styles.screen}>
            {backButton}
            <Text style={styles.title}>What's your father name ?</Text>
            <TextInput
              mode="outlined"
              style={styles.input}
              value={father}
              onChangeText={setFather}
              placeholder="Father's name"
              placeholderTextColor={theme.colors.muted}
              textColor="white"
            />
            <Button
              mode="contained"
              style={styles.button}
              onPress={() => setStep(3)}
              disabled={!father}
            >
              Next
            </Button>
          </View>
        );
      case 3:
        return (
          <View style={styles.screen}>
            {backButton}
            <Text style={styles.title}>What is your life dream?</Text>
            <TextInput
              mode="outlined"
              style={styles.input}
              value={dream}
              onChangeText={setDream}
              placeholder="Your dream"
              placeholderTextColor={theme.colors.muted}
              textColor="white"
            />
            <Button
              mode="contained"
              style={styles.button}
              onPress={saveData}
              disabled={!dream}
            >
              Finish
            </Button>
          </View>
        );
      default:
        return null;
    }
  };

  return renderStep()
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 1,
  },
  title: {
    fontSize: theme.fontSize.xl,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  input: {
    width: '80%',
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  button: {
    width: '60%',
    marginVertical: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
  },
});
