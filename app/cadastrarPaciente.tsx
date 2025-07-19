"use client";

import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { colors } from "@/styles/colors";
import ButtonWithIcon from "@/components/Button";
import Card from "@/components/Card";
import CustomInput from "@/components/CustomInput";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { formatCPF, formatDate, validateCPF, validateDate } from "@/utils/formatters";

interface PatientData {
  nome: string;
  nomeSocial: string;
  cpf: string;
  dataNascimento: string;
  numeroSUS: string;
}

const CadastroPaciente = () => {
  const router = useRouter();
  const windowWidth = Dimensions.get("window").width;

  const [formData, setFormData] = useState<PatientData>({
    nome: "",
    nomeSocial: "",
    cpf: "",
    dataNascimento: "",
    numeroSUS: "",
  });

  const [errors, setErrors] = useState<Partial<PatientData>>({});

  const updateFormData = (field: keyof PatientData, value: string) => {
    setFormData((prev: PatientData) => ({ ...prev, [field]: value }));
    // Limpa o erro do campo quando o usuário começa a digitar
    if (errors[field]) {
      setErrors((prev: Partial<PatientData>) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<PatientData> = {};

    if (!formData.nome.trim()) {
      newErrors.nome = "Nome é obrigatório";
    }

    if (!formData.cpf.trim()) {
      newErrors.cpf = "CPF é obrigatório";
    } else if (!validateCPF(formData.cpf)) {
      newErrors.cpf = "CPF inválido";
    }

    if (!formData.dataNascimento.trim()) {
      newErrors.dataNascimento = "Data de nascimento é obrigatória";
    } else if (!validateDate(formData.dataNascimento)) {
      newErrors.dataNascimento = "Data de nascimento inválida";
    }

    if (!formData.numeroSUS.trim()) {
      newErrors.numeroSUS = "Número do SUS é obrigatório";
    } else if (formData.numeroSUS.length !== 15) {
      newErrors.numeroSUS = "Número do SUS deve ter 15 dígitos";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      Alert.alert("Erro", "Por favor, corrija os erros no formulário");
      return;
    }

    try {
      await AsyncStorage.setItem("@paciente", JSON.stringify(formData));
      Alert.alert("Sucesso", "Paciente cadastrado com sucesso!", [
        { text: "OK", onPress: () => router.push("/infosClinicas") },
      ]);
    } catch (error) {
      console.error("Erro ao salvar dados do paciente:", error);
      Alert.alert("Erro", "Não foi possível salvar os dados do paciente.");
    }
  };

  const isFormValid = () => {
    return (
      formData.nome.trim() !== "" &&
      formData.cpf.trim() !== "" &&
      formData.dataNascimento.trim() !== "" &&
      formData.numeroSUS.trim() !== "" &&
      Object.keys(errors).length === 0
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Card
            title="Informações Pessoais"
            iconName="person-add"
            style={{ width: windowWidth > 600 ? "90%" : "95%" }}
          >
            <CustomInput
              label="Nome Completo"
              required
              placeholder="Digite o nome completo"
              value={formData.nome}
              onChangeText={(text) => updateFormData("nome", text)}
              error={errors.nome}
            />

            <View style={styles.divider} />

            <CustomInput
              label="Nome Social"
              placeholder="Digite o nome social (se aplicável)"
              value={formData.nomeSocial}
              onChangeText={(text) => updateFormData("nomeSocial", text)}
            />

            <View style={styles.divider} />

            <CustomInput
              label="CPF"
              required
              iconName="card"
              placeholder="000.000.000-00"
              value={formData.cpf}
              onChangeText={(text) => updateFormData("cpf", formatCPF(text))}
              keyboardType="numeric"
              maxLength={14}
              error={errors.cpf}
            />

            <View style={styles.divider} />

            <CustomInput
              label="Data de Nascimento"
              required
              iconName="calendar"
              placeholder="DD/MM/AAAA"
              value={formData.dataNascimento}
              onChangeText={(text) => updateFormData("dataNascimento", formatDate(text))}
              keyboardType="numeric"
              maxLength={10}
              error={errors.dataNascimento}
            />

            <View style={styles.divider} />

            <CustomInput
              label="Número do SUS"
              required
              iconName="medical"
              placeholder="Digite o número do cartão SUS"
              value={formData.numeroSUS}
              onChangeText={(text) => updateFormData("numeroSUS", text)}
              keyboardType="numeric"
              maxLength={15}
              helperText="O cartão SUS possui 15 dígitos numéricos"
              error={errors.numeroSUS}
            />
          </Card>

          <View style={styles.buttonContainer}>
            <ButtonWithIcon
              title="Salvar Cadastro"
              iconName="save"
              onPress={handleSave}
              backgroundColor={colors.darkBlue500}
              width={windowWidth > 600 ? "60%" : "90%"}
              disabled={!isFormValid()}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 15,
  },
  buttonContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
    width: "100%",
  },
});

export default CadastroPaciente;
