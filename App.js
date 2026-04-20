import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { HabitProvider } from './src/context/HabitContext';
import HomeScreen from './src/screens/HomeScreen';
import StatsScreen from './src/screens/StatsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View
      style={{
        backgroundColor: '#16213e',
        borderTopWidth: 1,
        borderTopColor: '#0f3460',
        paddingBottom: 8,
        paddingTop: 8,
        flexDirection: 'row',
        justifyContent: 'space-around',
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            preventDefault: !isFocused,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <View
            key={route.key}
            onTouchEnd={onPress}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
            }}
          >
            {options.tabBarIcon ? (
              options.tabBarIcon({ focused: isFocused, color: isFocused ? '#e94560' : '#a0aec0' })
            ) : (
              <View />
            )}
          </View>
        );
      })}
    </View>
  );
};

const TabBarIcon = ({ icon, focused }) => (
  <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>{icon}</Text>
);

export default function App() {
  return (
    <HabitProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#0f1419" />
        <Tab.Navigator
          tabBar={(props) => <CustomTabBar {...props} />}
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#e94560',
            tabBarInactiveTintColor: '#a0aec0',
          }}
        >
        <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ focused }) => <TabBarIcon icon="🏠" focused={focused} />,
              title: 'Home',
            }}
          />
          <Tab.Screen
            name="Stats"
            component={StatsScreen}
            options={{
              tabBarIcon: ({ focused }) => <TabBarIcon icon="📊" focused={focused} />,
              title: 'Statistics',
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              tabBarIcon: ({ focused }) => <TabBarIcon icon="⚙️" focused={focused} />,
              title: 'Settings',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </HabitProvider>
  );
}
