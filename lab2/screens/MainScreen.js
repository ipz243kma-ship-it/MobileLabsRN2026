import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import NewsItem from '../components/NewsItem';
import { generateNews } from '../data/news';

export default function MainScreen({ navigation }) {
  const [news, setNews] = useState(generateNews(1, 20));
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setNews(generateNews(1, 20));
      setRefreshing(false);
    }, 1500);
  };

  const loadMoreNews = () => {
    if (loadingMore) return;

    setLoadingMore(true);

    setTimeout(() => {
      const newItems = generateNews(news.length + 1, 10);
      setNews([...news, ...newItems]);
      setLoadingMore(false);
    }, 1500);
  };

  return (
    <FlatList
      data={news}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <NewsItem
          item={item}
          onPress={() => navigation.navigate('Details', { news: item })}
        />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Список новин</Text>
          <Text style={styles.headerText}>
            Приклад FlatList з Pull-to-Refresh та Infinite Scroll
          </Text>
        </View>
      }
      ListFooterComponent={
        loadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator size="large" />
            <Text>Завантаження...</Text>
          </View>
        ) : (
          <View style={styles.footer}>
            <Text>Прокрутіть вниз для підвантаження</Text>
          </View>
        )
      }
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReached={loadMoreNews}
      onEndReachedThreshold={0.5}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: '#f1f5f9',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  headerText: {
    fontSize: 15,
    color: '#555',
  },
  separator: {
    height: 4,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
});