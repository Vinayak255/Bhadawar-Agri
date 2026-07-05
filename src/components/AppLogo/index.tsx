import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../theme";

export default function AppLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🌱</Text>

      <Text style={styles.title}>Bhadawar Agri</Text>

      <Text style={styles.subtitle}>
        AI Powered Agriculture Assistant
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 35,
  },

  logo: {
    fontSize: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: Colors.primary,
    marginTop: 10,
  },

  subtitle: {
    color: Colors.gray,
    marginTop: 8,
  },
});