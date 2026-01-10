import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Inch() {
  const [inch, setInch] = useState("");
  const [cm, setCm] = useState(0);

  function convertToCm() {
    const result = Number(inch) * 2.54;
    setCm(result);
  }

  return (
    <View style={styles.container}>

      {/* การ์ด */}
      <View style={styles.card}>
        <Text style={styles.mainTitle}>แปลงนิ้วเป็นเซนติเมตร</Text>

        <Text style={styles.resultText}>
          {inch || 0} นิ้ว
        </Text>
        <Text style={styles.areaText}>
          = {cm.toFixed(2)} ซม.
        </Text>

        <TextInput
          style={styles.textInput}
          placeholder="กรอกจำนวนนิ้ว"
          keyboardType="numeric"
          value={inch}
          onChangeText={setInch}
        />

        <TouchableOpacity style={styles.button} onPress={convertToCm}>
          <Text style={styles.buttonText}>คำนวณ</Text>
        </TouchableOpacity>
      </View>

      
      <TouchableOpacity onPress={() => router.push("/")}>
        <Text style={styles.backText}>กลับหน้าแรก</Text>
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

  card: {
    width: "85%",
    backgroundColor: "#ffffff",
    paddingVertical: 35,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 20,
  },

  mainTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#805d67",
    marginBottom: 10,
  },

  resultText: {
    fontSize: 16,
    color: "#b5838d",
  },

  areaText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#805d67",
    marginBottom: 20,
  },

  textInput: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#f2b5c4",
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#ff9db5",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },

  backText: {
    color: "#b5838d",
    fontSize: 14,
    marginTop: 10,
  },
});
