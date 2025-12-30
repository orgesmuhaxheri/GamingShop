import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProductScreen from '../screens/ProductScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator({ addToCart }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home">
        {props => <HomeScreen {...props} addToCart={addToCart} />}
      </Stack.Screen>
      <Stack.Screen name="ProductDetail" component={ProductScreen} options={{ title: 'Product Details' }} />
    </Stack.Navigator>
  );
}
