import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Square() {
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [area, setArea] = useState(0);

  function calSquare() {
    const result = Number(width) * Number(length);
    setArea(result);
  }

  return (
    <View style={styles.container}>

      
      <View style={styles.card}>
        <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

        <Text style={styles.resultText}>
          กว้าง {width || 0} ซม. ยาว {length || 0} ซม.
        </Text>
        <Text style={styles.areaText}>
          พื้นที่ = {area} ตร.ซม.
        </Text>

        <TextInput
          style={styles.textInput}
          placeholder="กรอกความกว้าง (ซม.)"
          keyboardType="numeric"
          value={width}
          onChangeText={setWidth}
        />

        <TextInput
          style={styles.textInput}
          placeholder="กรอกความยาว (ซม.)"
          keyboardType="numeric"
          value={length}
          onChangeText={setLength}
        />

        <TouchableOpacity style={styles.button} onPress={calSquare}>
          <Text style={styles.buttonText}>คำนวณ</Text>
        </TouchableOpacity>
      </View>

      
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.navigate("/inch")}
      >
        <Text style={styles.backText}>ไปหน้า inch</Text>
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
    marginBottom: 15,
  },

  resultText: {
    fontSize: 14,
    color: "#b5838d",
  },

  areaText: {
    fontSize: 18,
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
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#ff9db5",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginTop: 10,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },

  backButton: {
    marginTop: 10,
  },

  backText: {
    color: "#b5838d",
    fontSize: 14,
  },
});
