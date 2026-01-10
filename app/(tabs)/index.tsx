import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      {/* การ์ดเฉพาะข้อความต้อนรับ */}
      <View style={styles.card}>
        <Text style={styles.welcomeText}>ยินดีต้อนรับสู่</Text>
        <Text style={styles.appName}>App Calculate</Text>
      </View>


      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.85}
        onPress={() => router.navigate("/square")}
      >
        <Text style={styles.buttonText}>เริ่มคำนวณ</Text>
      </TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff0f5",
    justifyContent: "center",
    alignItems: "center",
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#b5838d",
    marginBottom: 25,
  },
  button: {
    backgroundColor: "#ffb4c6",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },
  welcomeText: {
    fontSize: 20,
    color: "#805d67",
  },
  appName: {
    fontSize: 32,
    fontWeight: "800",
    color: "#805d67",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#ffffff",
    paddingVertical: 30,
    paddingHorizontal: 35,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
});
