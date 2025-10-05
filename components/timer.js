import { useEffect, useState } from 'react';
import { theme } from '../constants/theme';
import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';

export const Timer = () => {
  const [seconds, setSeconds] = useState(30 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1 >= 0 ? prev - 1 : prev);
      }, 1000);
    } else if (seconds === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(30 * 60);
  };

  const adjustTime = (deltaMinutes) => {
    if (!isRunning) {
      setSeconds((prev) => Math.max(0, prev + deltaMinutes * 60));
    }
  };
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{
        fontSize: 72,
        color: theme.colors.primary,
        fontWeight: 'bold',
        marginBottom: theme.spacing.lg,
        marginTop: theme.spacing.lg
      }}>
        {formatTime(seconds)}
      </Text>
      {!isRunning ? (
        <View style={{ flexDirection: 'row', marginBottom: theme.spacing.sm }}>
          <Button
            mode="outlined"
            onPress={() => adjustTime(-1)}
            style={{ marginRight: theme.spacing.sm }}
            compact
          >
            -1 min
          </Button>
          <Button
            mode="outlined"
            onPress={() => adjustTime(1)}
            style={{ marginRight: theme.spacing.sm }}
            compact
          >
            +1 min
          </Button>
          <Button mode="contained" onPress={startTimer} compact>
            Start
          </Button>
        </View>
      ) : (
        <Button mode="outlined" onPress={resetTimer} style={{ marginBottom: theme.spacing.sm }}>
          Reset
        </Button>
      )}
    </View>
  );
}
