import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="acompanhamento" />
      <Stack.Screen name="infosClinicas" />
      <Stack.Screen name="medicamentos" />
      <Stack.Screen name="pacienteCadastrado" />
      <Stack.Screen name="exames" />
      <Stack.Screen name="idPaciente" />
      <Stack.Screen name="fimDeCadastro" />
      <Stack.Screen name="cadastrarPaciente" />
      <Stack.Screen name="+not-found" options={{ headerShown: false }} />
    </Stack>
  );
}
