import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { ComponentProps } from 'react';

import { colors } from '@/constants/theme';
import { useBookings } from '@/hooks/useBookings';
import type { AppTabsParamList } from '@/navigation/types';
import { MyBookingsScreen } from '@/screens/MyBookingsScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { SessionsScreen } from '@/screens/SessionsScreen';

type IconName = ComponentProps<typeof Ionicons>['name'];

const Tab = createBottomTabNavigator<AppTabsParamList>();

const TAB_ICONS: Record<keyof AppTabsParamList, IconName> = {
  Sessions: 'school-outline',
  MyBookings: 'calendar-outline',
  Profile: 'person-outline',
};

export function AppTabs() {
  const { data: bookings } = useBookings();
  const bookingCount = bookings?.length ?? 0;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: colors.white,
        tabBarActiveTintColor: colors.navy,
        tabBarIcon: ({ color, size }) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Sessions" component={SessionsScreen} options={{ title: 'Sessions' }} />
      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{
          title: 'My Bookings',
          tabBarBadge: bookingCount > 0 ? bookingCount : undefined,
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}