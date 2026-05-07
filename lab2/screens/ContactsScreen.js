import React from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
} from 'react-native';

const contacts = [
  {
    title: 'А',
    data: ['Андрій', 'Артем', 'Аліна'],
  },
  {
    title: 'Б',
    data: ['Богдан', 'Борис'],
  },
  {
    title: 'В',
    data: ['Віктор', 'Валерія'],
  },
  {
    title: 'К',
    data: ['Катерина', 'Кирило'],
  },
];

export default function ContactsScreen() {
  return (
    <SectionList
      sections={contacts}
      keyExtractor={(item, index) => item + index}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.name}>{item}</Text>
        </View>
      )}
      renderSectionHeader={({ section }) => (
        <View style={styles.header}>
          <Text style={styles.headerText}>{section.title}</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2563eb',
    padding: 10,
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  item: {
    backgroundColor: '#fff',
    padding: 16,
  },
  name: {
    fontSize: 17,
  },
  separator: {
    height: 1,
    backgroundColor: '#ddd',
  },
});