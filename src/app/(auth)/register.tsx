import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { router } from "expo-router";

import AppInput from "../../components/AppInput";
import AppLogo from "../../components/AppLogo";
import { Colors } from "../../theme";
import AppButton from "@/components/AppButtons";

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    console.log({
      fullName,
      mobile,
      village,
      district,
      password,
      confirmPassword,
    });

    // Backend integration will come later
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AppLogo />

      <Text style={styles.heading}>Create Farmer Account</Text>

      <AppInput
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />

      <AppInput
        placeholder="Mobile Number"
        value={mobile}
        onChangeText={setMobile}
        keyboardType="phone-pad"
      />

      <AppInput
        placeholder="Village"
        value={village}
        onChangeText={setVillage}
      />

      <AppInput
        placeholder="District"
        value={district}
        onChangeText={setDistrict}
      />

      <AppInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <AppInput
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <AppButton
        title="Create Account"
        onPress={handleRegister}
      />

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.loginText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 20,
    textAlign: "center",
  },

  loginText: {
    marginTop: 20,
    textAlign: "center",
    color: Colors.primary,
    fontWeight: "600",
  },
});