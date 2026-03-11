import React from 'react'; 
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>111219008</Text>
        <Text style={styles.subtitle}>謝芷瑀的week1作業◔.̮◔✧</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#BDD7D1",
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 10,
    color:"#583722"
  },
  subtitle: {
    fontSize: 20,
    color: "#583722",
    textAlign: "center",
    marginBottom: 10,
  },
});