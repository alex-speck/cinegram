
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Tabs } from "expo-router";
import { Clapperboard, NotebookText, Search } from "lucide-react-native";
import { StatusBar, useWindowDimensions } from "react-native";

const queryClient = new QueryClient();

export default function RootLayout() {
  const { width, height } = useWindowDimensions();

  const horizontalMargin = Math.max(16, Math.min(28, width * 0.06));
  const bottomMargin = Math.max(18, Math.min(28, height * 0.025));

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar barStyle="light-content" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            position: "absolute",
            bottom: bottomMargin,
            left: horizontalMargin,
            right: horizontalMargin,
            height: 65,
            borderRadius: 24,
            backgroundColor: "#171717",
            borderTopWidth: 0,
            elevation: 8,
            paddingTop: 8,
            paddingBottom: 8,
          },
          tabBarItemStyle: {
            borderRadius: 18,
          },
          tabBarActiveTintColor: "#FBBF24",
          tabBarInactiveTintColor: "#9CA3AF",
          
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarLabel: 'Filmes',
            tabBarIcon: ({ color, focused, size}) => (<Clapperboard size={size} color={color} />)
          }}
        />
        <Tabs.Screen
          name="buscar"
          options={{
            tabBarLabel: 'Buscar',
            tabBarIcon: ({ color, focused, size }) => (<Search size={size} color={color} />)
          }}
        />
        <Tabs.Screen 
          name="resenhas"
          options={{
            tabBarLabel: 'Resenhas',
            tabBarIcon: ({ color, size }) => (<NotebookText color={color} size={size} />)
          }}
        />
      </Tabs>
    </QueryClientProvider>
  );
}
