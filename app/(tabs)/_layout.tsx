import { Tabs, useRouter } from 'expo-router';
import { Home, Plus, Salad, UserRound, UsersRound } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

const active = '#ff7a30';
const inactive = '#a5a5a8';

export default function TabsLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          bottom: 18,
          left: 24,
          right: 24,
          height: 70,
          borderRadius: 35,
          position: 'absolute',
          borderTopWidth: 0,
          backgroundColor: '#ffffff',
          shadowColor: '#000000',
          shadowOpacity: 0.1,
          shadowRadius: 20,
          elevation: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <Home color={focused ? active : inactive} size={22} />,
        }}
      />
      <Tabs.Screen
        name="nutrition"
        options={{
          tabBarIcon: ({ focused }) => <Salad color={focused ? active : inactive} size={22} />,
        }}
      />
      <Tabs.Screen
        name="start"
        options={{
          tabBarButton: () => (
            <Pressable
              accessibilityLabel="Start gym activity"
              onPress={() => router.push('/workout')}
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: '#ff7a30',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: -20,
                shadowColor: '#ff7a30',
                shadowOpacity: 0.45,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 4 },
                elevation: 8,
              }}
            >
              <Plus color="#ffffff" strokeWidth={3} size={30} />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="social"
        options={{
          tabBarIcon: ({ focused }) => <UsersRound color={focused ? active : inactive} size={22} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => <UserRound color={focused ? active : inactive} size={22} />,
        }}
      />
    </Tabs>
  );
}
