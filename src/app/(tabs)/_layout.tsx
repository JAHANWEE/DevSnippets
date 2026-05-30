// ============================================================
// DevSnippets - Tab Layout (Slack sidebar-style navigation)
// ============================================================

import React from 'react';
import { Tabs } from 'expo-router';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks';
import { palette } from '@/constants/theme';

export default function TabLayout() {
  const { theme, themeMode } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: themeMode === 'dark' ? palette.sidebar : '#FFFFFF',
          borderTopColor: theme.border,
          borderTopWidth: 0.5,
          height: 80,
          paddingTop: 6,
          paddingBottom: 24,
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: themeMode === 'dark' ? '#9B9B9D' : theme.textSecondary,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.active]}>⌂</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="snippets"
        options={{
          title: 'Snippets',
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.active]}>◇</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Starred',
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.active]}>★</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="files"
        options={{
          title: 'Files',
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.active]}>▤</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.active]}>⚙</Text>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontSize: 20,
    color: '#9B9B9D',
  },
  active: {
    color: '#FFFFFF',
  },
});
