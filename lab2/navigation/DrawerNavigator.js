import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import StackNavigator from './StackNavigator';
import ContactsScreen from '../screens/ContactsScreen';

const Tab = createBottomTabNavigator();

export default function DrawerNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Новини"
        component={StackNavigator}
        options={{
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Контакти"
        component={ContactsScreen}
      />
    </Tab.Navigator>
  );
}