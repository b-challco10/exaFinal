import { Image, StyleSheet, Text, View } from "react-native";
const Detalle = () => {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.icono}>📍</Text>
        <Text style={styles.texto}>Connaught Place, Delhi, 110001</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.icono}>🕒</Text>
        <Text style={styles.texto}>08-00 to 22-00 , All days of week</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.icono}>📞</Text>
        <Text style={styles.texto}>1800-420-8400</Text>
      </View>
      <View style={styles.redesSociales}>
        <Image
          source={require("../../assets/twitter.png")}
          style={styles.socialIcon}
          resizeMode="contain"
        />
        <Image
          source={require("../../assets/facebook.png")}
          style={styles.socialIcon}
          resizeMode="contain"
        />
        <Image
          source={require("../../assets/instagram.png")}
          style={styles.socialIcon}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};
export default Detalle;
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 25,
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  icono: {
    fontSize: 20,
    marginRight: 18,
  },
  texto: {
    fontSize: 18,
    color: "#000",
    flex: 1,
  },
  redesSociales: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 35,
    marginTop: 5,
  },
  socialIcon: {
    width: 40,
    height: 40,
  },
});
