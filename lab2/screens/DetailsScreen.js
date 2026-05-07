import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { news } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: news.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{news.title}</Text>
        <Text style={styles.description}>{news.description}</Text>

        <Text style={styles.fullText}>
          Це детальний екран новини. Дані на цей екран були передані через
          параметри навігації. У React Navigation це робиться за допомогою
          navigation.navigate та обʼєкта params.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 240,
  },
  content: {
    padding: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 18,
  },
  fullText: {
    fontSize: 16,
    lineHeight: 24,
  },
});