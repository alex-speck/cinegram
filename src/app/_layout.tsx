
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { inicializarDatabase } from "../db/iniciarDatabase";

const queryClient = new QueryClient();

export default function RootLayout() {

  return (
    <SQLiteProvider databaseName="filmes.db" onInit={inicializarDatabase}>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{
          headerShown: false
        }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="filme/[id]" />
          <Stack.Screen name="resenha/nova.tsx" />
        </Stack>
      </QueryClientProvider>
    </SQLiteProvider>

  );
}
