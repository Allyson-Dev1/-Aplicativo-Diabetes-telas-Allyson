import React, { useEffect } from "react";
import { Stack, SplashScreen } from "expo-router";
import { useFonts } from "expo-font";
import Header from "@/components/Header";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope: require("../assets/fonts/Anton_SC,Manrope/Manrope/Manrope-VariableFont_wght.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const renderHeader = (route: string) => {
    return <Header route={route} />;
  };

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          header: () => renderHeader("index"),
        }}
      />
      <Stack.Screen
        name="acompanhamento"
        options={{
          title: "Acompanhamento",
          headerShown: true,
          header: () => renderHeader("acompanhamento"),
        }}
      />
      <Stack.Screen
        name="infosClinicas"
        options={{
          title: "Informações Clínicas",
          headerShown: true,
          header: () => renderHeader("infosClinicas"),
        }}
      />
      <Stack.Screen
        name="medicamentos"
        options={{
          title: "Medicamentos",
          headerShown: true,
          header: () => renderHeader("medicamentos"),
        }}
      />
      <Stack.Screen
        name="pacienteCadastrado"
        options={{
          title: "Paciente Cadastrado",
          headerShown: true,
          header: () => renderHeader("pacienteCadastrado"),
        }}
      />
      <Stack.Screen
        name="exames"
        options={{
          title: "Exames",
          headerShown: true,
          header: () => renderHeader("exames"),
        }}
      />
      <Stack.Screen
        name="idPaciente"
        options={{
          title: "Paciente",
          headerShown: true,
          header: () => renderHeader("idPaciente"),
        }}
      />
      <Stack.Screen
        name="fimDeCadastro"
        options={{
          title: "Fim de Cadastro",
          headerShown: true,
          header: () => renderHeader("fimDeCadastro"),
        }}
      />
      <Stack.Screen
        name="cadastrarPaciente"
        options={{
          title: "Cadastrar Paciente",
          headerShown: true,
          header: () => renderHeader("cadastrarPaciente"),
        }}
      />
      <Stack.Screen name="+not-found" options={{ headerShown: false }} />
    </Stack>
  );
}
