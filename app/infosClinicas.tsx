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
import { Ionicons } from "@expo/vector-icons";

const InfosClinicas = () => {
  const router = useRouter();

  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
  const [otherComplication, setOtherComplication] = useState("");
  const [otherComorbidity, setOtherComorbidity] = useState("");
  const [showComplicationInput, setShowComplicationInput] = useState(false);
  const [showComorbidityInput, setShowComorbidityInput] = useState(false);

  const sections = [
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
    setCheckedItems((prevState: { [key: string]: boolean }) => ({
      ...prevState,
      [title]: !prevState[title],
    }));
  };

  const handleSaveClinicalInfo = async () => {
    const clinicalData = {
      checkedItems,
      otherComplication,
      otherComorbidity,
    };
  
    try {
      await AsyncStorage.mergeItem("@paciente", JSON.stringify({ clinicalData }));
      router.push("/medicamentos");
    } catch (error) {
      console.error("Erro ao salvar informações clínicas:", error);
      Alert.alert("Erro", "Não foi possível salvar as informações clínicas.");
    }
  };

  const renderSection = (section: { title: string; data: string[] }) => (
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
            value={!!checkedItems[item]}
            onValueChange={() => handleCheckboxChange(item)}
          />
          <Text style={styles.checkboxText}>{item}</Text>
        </TouchableOpacity>
      ))}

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
              value={otherComplication}
              onChangeText={setOtherComplication}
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
              value={otherComorbidity}
              onChangeText={setOtherComorbidity}
            />
          )}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Informações Clínicas</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>INFORMAÇÕES CLÍNICAS</Text>
        
        {sections.map(renderSection)}

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={handleSaveClinicalInfo}
          >
            <Ionicons name="arrow-forward" size={24} color="#000" style={styles.buttonIcon} />
            <Text style={styles.nextButtonText}>AVANÇAR</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  headerSpacer: {
    width: 40,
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
  nextButton: {
    backgroundColor: colors.softblue500,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    flexDirection: "row",
    justifyContent: "center",
    minWidth: 200,
  },
  nextButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 20,
  },
  buttonIcon: {
    marginRight: 10,
  },
});

export default InfosClinicas;
