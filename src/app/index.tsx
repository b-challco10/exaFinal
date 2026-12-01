import { StyleSheet, View } from "react-native";
import Encabezado from "../components/Encabezado";
export default function Index() {
  return (
    <View style={styles.container}>
      <Encabezado />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
