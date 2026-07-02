import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

export const LoadingScreen = ({ statusText = "Espera un momento, estamos diseñando tu estilo..." }) => {
  return (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/animations/hair-salon.json')} // Tu archivo JSON de Lottie
        autoPlay
        loop
        style={styles.animation}
      />
      <Text style={styles.text}>{statusText}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  animation: { width: 200, height: 200 },
  text: { marginTop: 20, fontSize: 16, fontWeight: '600', color: '#333' }
});