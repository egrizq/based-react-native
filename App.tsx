// import { ScreenContent } from 'components/ScreenContent';
// import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import { View, Text } from 'react-native';
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button } from '@react-navigation/elements';

import './global.css';

function UserScreen() {
  return (
    <View>
      <Text className="pt-10 text-2xl font-semibold text-blue-300">
        Welcome to my Users screen!
      </Text>
    </View>
  );
}

function HomeScreen() {
  const Navigation = useNavigation();

  return (
    <View>
      <Text className="pt-10 text-2xl font-semibold text-blue-300">Welcome to my Expo app!</Text>
      <Button
        onPress={() => {
          Navigation.navigate('User');
        }}>
        Go to users page
      </Button>
    </View>
  );
}

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Home',
  screens: {
    Home: HomeScreen,
    User: UserScreen,
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}
