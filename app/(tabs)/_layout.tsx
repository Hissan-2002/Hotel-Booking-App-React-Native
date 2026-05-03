import { Redirect, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuthContext } from '@/context/AuthContext';
import { theme } from '@/constants/theme';

export default function TabLayout() {
  const { user, loading } = useAuthContext();
  const insets = useSafeAreaInsets();

  if (!loading && !user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: theme.bgWhite,
          height: 65 + insets.bottom,
          borderTopWidth: 0,
          paddingBottom: insets.bottom,
        },
        tabBarIcon: ({ focused, size }) => {
          const names: Record<string, keyof typeof Ionicons.glyphMap> = {
            index: 'home-outline',
            search: 'search-outline',
            favorites: 'heart-outline',
            profile: 'person-outline',
          };
          return (
            <Ionicons
              name={names[route.name] ?? 'ellipse-outline'}
              size={size}
              color={focused ? theme.teal : theme.textSecond}
            />
          );
        },
      })}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
        }}
      />
    </Tabs>
  );
}
