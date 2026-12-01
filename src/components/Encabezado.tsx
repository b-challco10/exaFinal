import { Image, StyleSheet, Text, View } from "react-native";
const Encabezado = () => {
  return (
    <View style={styles.container}>
      <View style={styles.encabezado}>
        <Text style={styles.salir}>‹</Text>
        <Text style={styles.titulo}>Contact Us</Text>
      </View>
      <View>
        <Image
          source={require("../../assets/foto.jpg")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};
export default Encabezado;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  encabezado: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  salir: {
    position: "absolute",
    left: 30,
    backgroundColor: "#B45CE0",
    color: "#fff",
    fontSize: 30,
    width: 27,
    height: 27,
    textAlign: "center",
    lineHeight: 25,
  },
  titulo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#000",
  },
  image: {
    width: "100%",
    height: 330,
    marginTop: 35,
  },
});
