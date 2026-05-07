import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useGame } from '../context/GameContext';

export default function TasksScreen() {
  const {
    score,
    tapCount,
    doubleTapCount,
    longPressed,
    dragged,
    swipedRight,
    swipedLeft,
    pinched,
    darkTheme,
  } = useGame();

  const tasks = [
    { title: 'Зробити 10 кліків', done: tapCount >= 10 },
    { title: 'Зробити подвійний клік 5 разів', done: doubleTapCount >= 5 },
    { title: 'Утримувати обʼєкт 3 секунди', done: longPressed },
    { title: 'Перетягнути обʼєкт', done: dragged },
    { title: 'Зробити свайп вправо', done: swipedRight },
    { title: 'Зробити свайп вліво', done: swipedLeft },
    { title: 'Змінити розмір обʼєкта', done: pinched },
    { title: 'Отримати 100 очок', done: score >= 100 },
    { title: 'Власне завдання: набрати 50 очок', done: score >= 50 },
  ];

  return (
    <ScrollView style={[styles.container, darkTheme && styles.darkContainer]}>
      <Text style={[styles.title, darkTheme && styles.darkText]}>
        Challenges
      </Text>

      {tasks.map((task, index) => (
        <View key={index} style={styles.task}>
          <Text style={styles.icon}>{task.done ? '✅' : '⭕'}</Text>
          <Text style={styles.taskText}>{task.title}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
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
    marginBottom: 20,
  },
  task: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  icon: {
    fontSize: 22,
    marginRight: 12,
  },
  taskText: {
    fontSize: 16,
  },
});