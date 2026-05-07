import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import {
  Gesture,
  GestureDetector,
  Directions,
} from 'react-native-gesture-handler';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';

import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const {
    score,
    addScore,
    setTapCount,
    setDoubleTapCount,
    setLongPressed,
    setDragged,
    setSwipedRight,
    setSwipedLeft,
    setPinched,
    darkTheme,
  } = useGame();

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const tap = Gesture.Tap()
    .numberOfTaps(1)
    .onEnd(() => {
      runOnJS(addScore)(1);
      runOnJS(setTapCount)(prev => prev + 1);
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      runOnJS(addScore)(2);
      runOnJS(setDoubleTapCount)(prev => prev + 1);
    });

  const longPress = Gesture.LongPress()
    .minDuration(3000)
    .onEnd(() => {
      runOnJS(addScore)(5);
      runOnJS(setLongPressed)(true);
    });

  const pan = Gesture.Pan()
    .onUpdate(event => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      runOnJS(setDragged)(true);

      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const flingRight = Gesture.Fling()
    .direction(Directions.RIGHT)
    .onEnd(() => {
      runOnJS(addScore)(Math.floor(Math.random() * 10) + 1);
      runOnJS(setSwipedRight)(true);
    });

  const flingLeft = Gesture.Fling()
    .direction(Directions.LEFT)
    .onEnd(() => {
      runOnJS(addScore)(Math.floor(Math.random() * 10) + 1);
      runOnJS(setSwipedLeft)(true);
    });

  const pinch = Gesture.Pinch()
    .onUpdate(event => {
      scale.value = event.scale;
    })
    .onEnd(() => {
      runOnJS(addScore)(3);
      runOnJS(setPinched)(true);

      scale.value = withSpring(1);
    });

  const composedGesture = Gesture.Simultaneous(
    Gesture.Exclusive(doubleTap, tap),
    longPress,
    pan,
    flingRight,
    flingLeft,
    pinch
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <View style={[styles.container, darkTheme && styles.darkContainer]}>
      <Text style={[styles.title, darkTheme && styles.darkText]}>
        Gesture Clicker
      </Text>

      <View style={styles.scoreBox}>
        <Text style={styles.scoreLabel}>SCORE</Text>

        <Text style={styles.score}>
          {score}
        </Text>
      </View>

      <GestureDetector gesture={composedGesture}>
        <Animated.View style={[styles.button, animatedStyle]}>
          <Text style={styles.buttonText}>
            TAP ME
          </Text>
        </Animated.View>
      </GestureDetector>

      <View style={styles.infoBox}>
        <Text>Tap: +1 point</Text>
        <Text>Double tap: +2 points</Text>
        <Text>Long press 3 sec: +5 points</Text>
        <Text>Swipe: random points</Text>
        <Text>Pinch: +3 points</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
    backgroundColor: '#f5f8ff',
  },

  darkContainer: {
    backgroundColor: '#111827',
  },

  darkText: {
    color: '#fff',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  scoreBox: {
    width: width * 0.45,
    padding: 20,
    backgroundColor: '#e0f2fe',
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 40,
  },

  scoreLabel: {
    fontSize: 12,
    color: '#64748b',
  },

  score: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#0284c7',
  },

  button: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#0ea5e9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 8,
    borderColor: '#bae6fd',
    marginBottom: 40,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  infoBox: {
    width: '85%',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 16,
    gap: 8,
  },
});