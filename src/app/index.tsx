import { ScrollView, StyleSheet, View } from "react-native";
import Detalle from "../components/Detalle";
import Encabezado from "../components/Encabezado";

const Index = () => {
  return (
    <ScrollView style={styles.container}>
      <View>
        <Encabezado />
        <Detalle />
      </View>
    </ScrollView>
  );
};

export default Index;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
