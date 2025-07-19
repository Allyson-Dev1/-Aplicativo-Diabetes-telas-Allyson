import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  ScrollView,
  SafeAreaView,
  Alert 
} from "react-native";
import { useRouter } from "expo-router";
import Checkbox from 'expo-checkbox';
import { colors } from "@/styles/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ButtonWithIcon from "@/components/Button";

interface ClinicalData {
  checkedItems: { [key: string]: boolean };
  otherComplication: string;
  otherComorbidity: string;
}

interface SectionData {
  title: string;
  data: string[];
}

const InfosClinicas = () => {
  const router = useRouter();

  const [clinicalData, setClinicalData] = useState<ClinicalData>({
    checkedItems: {},
    otherComplication: "",
    otherComorbidity: "",
  });

  const [showComplicationInput, setShowComplicationInput] = useState(false);
  const [showComorbidityInput, setShowComorbidityInput] = useState(false);

  const sections: SectionData[] = [
    {
      title: "Tempo de enfermidade",
      data: ["Até 3 anos", "3 a 5 anos", "Mais de 5 anos", "Mais de 10 anos", "Mais de 20 anos"]
    },
    {
      title: "Fatores de riscos",
      data: ["Hipertensão", "Colesterol alto", "História familiar", "Sedentarismo"]
    },
    {
      title: "Complicações",
      data: ["Retinopatia", "Nefropatia", "Neuropatia"]
    },
    {
      title: "Comorbidades",
      data: ["Obesidade", "Doença cardíaca", "Depressão"]
    },
  ];

  const handleCheckboxChange = (title: string) => {
    setClinicalData((prev: ClinicalData) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [title]: !prev.checkedItems[title],
      }
    }));
  };

  const handleSaveClinicalInfo = async () => {
    try {
      await AsyncStorage.mergeItem("@paciente", JSON.stringify({ clinicalData }));
      router.push("/medicamentos");
    } catch (error) {
      console.error("Erro ao salvar informações clínicas:", error);
      Alert.alert("Erro", "Não foi possível salvar as informações clínicas.");
    }
  };

  const renderSection = (section: SectionData) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      
      {section.data.map((item) => (
        <TouchableOpacity
          key={item}
          style={styles.checkboxContainer}
          onPress={() => handleCheckboxChange(item)}
        >
          <Checkbox
            style={styles.checkbox}
            value={!!clinicalData.checkedItems[item]}
            onValueChange={() => handleCheckboxChange(item)}
          />
          <Text style={styles.checkboxText}>{item}</Text>
        </TouchableOpacity>
      ))}

      {/* Inputs adicionais para Complicações e Comorbidades */}
      {section.title === "Complicações" && (
        <View style={styles.additionalInputContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowComplicationInput(!showComplicationInput)}
          >
            <Text style={styles.addButtonText}>Adicionar Outra Complicação</Text>
          </TouchableOpacity>
          {showComplicationInput && (
            <TextInput
              style={styles.input}
              placeholder="Digite outra complicação"
              value={clinicalData.otherComplication}
              onChangeText={(text: string) => setClinicalData((prev: ClinicalData) => ({ ...prev, otherComplication: text }))}
            />
          )}
        </View>
      )}

      {section.title === "Comorbidades" && (
        <View style={styles.additionalInputContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowComorbidityInput(!showComorbidityInput)}
          >
            <Text style={styles.addButtonText}>Adicionar Outra Comorbidade</Text>
          </TouchableOpacity>
          {showComorbidityInput && (
            <TextInput
              style={styles.input}
              placeholder="Digite outra comorbidade"
              value={clinicalData.otherComorbidity}
              onChangeText={(text: string) => setClinicalData((prev: ClinicalData) => ({ ...prev, otherComorbidity: text }))}
            />
          )}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>INFORMAÇÕES CLÍNICAS</Text>
        
        {sections.map(renderSection)}

        <View style={styles.buttonContainer}>
          <ButtonWithIcon
            title="Avançar"
            iconName="arrow-forward"
            onPress={handleSaveClinicalInfo}
            backgroundColor={colors.softblue500}
            textColor="#000"
            width="90%"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  pageTitle: {
    fontSize: 32,
    marginBottom: 30,
    fontWeight: "bold",
    color: "#2C2C2C",
    textAlign: "center",
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C2C2C",
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    paddingVertical: 4,
  },
  checkbox: {
    marginRight: 12,
    width: 24,
    height: 24,
  },
  checkboxText: {
    fontSize: 16,
    color: "#2C2C2C",
    flex: 1,
  },
  additionalInputContainer: {
    marginTop: 10,
  },
  addButton: {
    backgroundColor: colors.softblue500,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  input: {
    marginTop: 8,
    padding: 12,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  buttonContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
});

export default InfosClinicas;
