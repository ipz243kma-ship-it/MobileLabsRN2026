import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { useGame } from '../context/GameContext';

export default function SettingsScreen() {
  const { darkTheme, setDarkTheme } = useGame();

  return (
    <View style={[styles.container, darkTheme && styles.darkContainer]}>
      <Text style={[styles.title, darkTheme && styles.darkText]}>
        Settings
      </Text>

      <View style={styles.row}>
        <Text style={styles.text}>Dark theme</Text>
        <Switch value={darkTheme} onValueChange={setDarkTheme} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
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
  row: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
  },
});