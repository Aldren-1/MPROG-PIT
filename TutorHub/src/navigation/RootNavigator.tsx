import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useStoresHydrated } from '@/hooks/useStoresHydrated';
import { AppTabs } from '@/navigation/AppTabs';
import { AuthStack } from '@/navigation/AuthStack';
import type { RootStackParamList } from '@/navigation/types';
import { BookSessionScreen } from '@/screens/BookSessionScreen';
import { SessionDetailsScreen } from '@/screens/SessionDetailsScreen';
import { SplashScreen } from '@/screens/SplashScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: colors.white,
      }}
    >
      <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
      <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} options={{ title: 'Session' }} />
      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{ presentation: 'modal', title: 'Book a session' }}
      />
    </Stack.Navigator>
  );
}

export function RootNavigator() {
  const { session, isLoading } = useAuth();
  const storesHydrated = useStoresHydrated();

  if (isLoading || !storesHydrated) return <SplashScreen />;

  return <NavigationContainer>{session ? <AppStack /> : <AuthStack />}</NavigationContainer>;
}