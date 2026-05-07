import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer } from '@react-navigation/native';

const Tab = createMaterialTopTabNavigator();

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>ЖИТОМИРСЬКА{'\n'}ПОЛІТЕХНІКА</Text>
      <Text style={styles.title}>FirstMobileApp</Text>
    </View>
  );
}

function HomeScreen() {
  const news = Array(8).fill({
    title: 'Заголовок новини',
    date: 'Дата новини',
    text: 'Короткий текст новини',
  });

  return (
    <ScrollView style={styles.content}>
      <Text style={styles.screenTitle}>Новини</Text>

      {news.map((item, index) => (
        <View style={styles.newsItem} key={index}>
          <View style={styles.imagePlaceholder} />

          <View style={{ flex: 1 }}>
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsDate}>{item.date}</Text>
            <Text style={styles.newsText}>{item.text}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function GalleryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.gallery}>
      {Array(8)
        .fill(0)
        .map((_, i) => (
          <View style={styles.galleryItem} key={i} />
        ))}
    </ScrollView>
  );
}

function ProfileScreen() {
  return (
    <ScrollView style={styles.form}>
      <Text style={styles.screenTitle}>Реєстрація</Text>

      <Text style={styles.label}>Електронна пошта</Text>
      <TextInput style={styles.input} />

      <Text style={styles.label}>Пароль</Text>
      <TextInput style={styles.input} secureTextEntry />

      <Text style={styles.label}>Пароль (ще раз)</Text>
      <TextInput style={styles.input} secureTextEntry />

      <Text style={styles.label}>Прізвище</Text>
      <TextInput style={styles.input} value="Куц" />

      <Text style={styles.label}>Ім'я</Text>
      <TextInput style={styles.input} value="Максим" />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Зареєструватися</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Header />

        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#007bff',
            tabBarInactiveTintColor: '#888',
            tabBarIndicatorStyle: {
              backgroundColor: '#007bff',
            },
            tabBarStyle: {
              backgroundColor: '#eee',
            },
          }}
        >
          <Tab.Screen name="Головна" component={HomeScreen} />
          <Tab.Screen name="Фотогалерея" component={GalleryScreen} />
          <Tab.Screen name="Профіль" component={ProfileScreen} />
        </Tab.Navigator>

        <Text style={styles.footer}>
          Куц Максим Андрійович, ІПЗ-24-3
        </Text>
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },

  logo: {
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  content: {
    padding: 10,
  },

  screenTitle: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 10,
  },

  newsItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },

  imagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: '#ccc',
    marginRight: 10,
  },

  newsTitle: {
    fontWeight: 'bold',
  },

  newsDate: {
    color: '#888',
  },

  newsText: {
    fontSize: 13,
  },

  gallery: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },

  galleryItem: {
    width: '48%',
    height: 120,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },

  form: {
    padding: 15,
  },

  label: {
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    borderColor: '#ccc',
    marginTop: 5,
  },

  button: {
    backgroundColor: 'blue',
    padding: 15,
    marginTop: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },

  footer: {
    textAlign: 'center',
    padding: 10,
    fontSize: 12,
  },
});