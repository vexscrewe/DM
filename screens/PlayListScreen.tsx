import React, { use, useEffect, useState } from "react";
import {
  Touchable,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import { carregarDados } from "../config/database";
import { Audio } from "expo-av";

export default function PlayListScreen() {


  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity>
       
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.texto}>▶ Play</Text>
      </TouchableOpacity>

      <TouchableOpacity>
      
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    marginBottom: 100,
    gap: 10,
  },
  buttonPrev: {
    padding: 20,
    backgroundColor: "#cdb3b3",
    borderRadius: 10,
  },
  buttonPlay: {
    padding: 20,
    backgroundColor: "#ccc",
    borderRadius: 10,
  },
  buttonNext: {
    padding: 20,
    backgroundColor: "#ccc",
    borderRadius: 10,
  },
  texto: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
    textAlign: "center",
  },
});
