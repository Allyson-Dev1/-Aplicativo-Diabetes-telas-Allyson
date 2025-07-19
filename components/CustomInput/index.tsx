import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface CustomInputProps extends TextInputProps {
  label: string;
  required?: boolean;
  iconName?: keyof typeof Ionicons.glyphMap;
  helperText?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  required = false,
  iconName,
  helperText,
  error,
  containerStyle,
  ...textInputProps
}) => {
  return (
    <View style={[styles.inputGroup, containerStyle]}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <View style={[
        styles.inputContainer,
        error && styles.inputContainerError
      ]}>
        <TextInput
          style={styles.input}
          placeholderTextColor="rgba(0, 0, 0, 0.3)"
          {...textInputProps}
        />
        {iconName && (
          <Ionicons
            name={iconName}
            size={24}
            color={error ? "#F44336" : "#666"}
            style={styles.inputIcon}
          />
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 8,
  },
  required: {
    color: "#F44336",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  inputIcon: {
    paddingRight: 12,
  },
  helperText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    marginLeft: 4,
  },
  inputContainerError: {
    borderColor: "#F44336",
  },
  errorText: {
    fontSize: 12,
    color: "#F44336",
    marginTop: 4,
    marginLeft: 4,
  },
});

export default CustomInput; 