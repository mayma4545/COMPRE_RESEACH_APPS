import { StatusBar } from 'react-native';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';

import imageNavigatorStack from './components/imageNavigatorStack';
import { Dimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [fontsLoaded] = useFonts({
    'poppins': require('./assets/fonts/Poppins-Light.ttf'),
    'poppinsBold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Poppins-italic': require('./assets/fonts/Poppins-Italic.ttf'),
    'yellowtail': require('./assets/fonts/Yellowtail-Regular.ttf'),
    'sharp': require('./assets/fonts/MedievalSharp-Regular.ttf'),
    'brit': require('./assets/fonts/BrittanySignature.ttf'),
    'bodoni': require('./assets/fonts/Bodonitown.ttf'),
    'roman': require('./assets/fonts/Times New Romance.ttf'),
    'temp': require('./assets/fonts/TemporaLGCUni-Regular.ttf'),
    'clash': require('./assets/fonts/ClashGrotesk-Regular.otf'),
    'anton': require('./assets/fonts/Anton-Regular.ttf'),
    'ptsans': require('./assets/fonts/PTSans-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text>Loading fonts...</Text>
      </View>
    );
  }

  const Stack = createNativeStackNavigator();
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="loadStack" screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          
        </Stack.Navigator>
        <StatusBar showHideTransition={'fade'} />
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    fontFamily: 'yellowtail',
    flex: 1,
    backgroundColor: '#0c3263',
    alignItems: 'center',
    justifyContent: 'center',
    width: width,
    height: height,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
