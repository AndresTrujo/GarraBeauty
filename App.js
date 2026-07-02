import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { MainScreen } from './src/screens/mainScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <MainScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // Asegura que en la web el contenedor no colapse a 0px
    minHeight: '100vh',
    width: '100%',
  },
});