// ============================================================
// DevSnippets - Tab Layout
// ============================================================

import React from 'react';
import { Tabs } from 'expo-router';
import { useTheme } from '@/hooks';
import { palette } from '@/constants/theme';
import { HomeIcon, CodeIcon, StarIcon, FolderIcon, SettingsIcon } from '@/components/icons';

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
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="snippets"
        options={{
          title: 'Snippets',
          tabBarIcon: ({ color }) => <CodeIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Starred',
          tabBarIcon: ({ color }) => <StarIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="files"
        options={{
          title: 'Files',
          tabBarIcon: ({ color }) => <FolderIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <SettingsIcon color={color} size={20} />,
        }}
      />
    </Tabs>
  );
}
