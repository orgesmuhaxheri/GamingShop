import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackNavigator from './StackNavigator';
import CartScreen from '../screens/CartScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator({ cart, addToCart, removeFromCart }) {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab">
        {() => <StackNavigator addToCart={addToCart} />}
      </Tab.Screen>
      <Tab.Screen name="CartTab">
        {() => <CartScreen cart={cart} removeFromCart={removeFromCart} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
