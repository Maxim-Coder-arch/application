import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Home from './components/home';
import Menu from './components/menu';
import Generic from './components/generic';
import { styles } from './constants/styles/styles';

export default function App() {
  return (
    <View style={styles.container}>
      <Menu />
      <Home />
      <Generic />
      <StatusBar style="auto" />
    </View>
  );
}

