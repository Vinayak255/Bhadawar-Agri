import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../theme";

interface AppHeaderProps {
  title: string;
}

export default function AppHeader({ title }: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: Colors.primary,
  },
});