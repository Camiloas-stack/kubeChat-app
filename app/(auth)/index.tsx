import { router } from 'expo-router';
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={require("../../assets/images/icon-solo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Título */}
      <Text style={styles.title}>KubeChat</Text>
      <Text style={styles.subtitle}>
        ⚡ Un nodo a la vez — habla y conecta sin límites 🚀
      </Text>

      {/* Contenedor de botones */}
      <View style={styles.buttonContainer}>
        {/* Botón con usuario y contraseña */}
        <TouchableOpacity 
          style={styles.button} 
          activeOpacity={0.8}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.buttonText}>🔑 Sign in with Email & Password</Text>
        </TouchableOpacity>

        {/* Divider con OR */}
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>

        {/* Botón de registro (menos llamativo) */}
        <TouchableOpacity 
          style={[styles.button, styles.registerButton]} 
          activeOpacity={0.8}
          onPress={() => router.push('/(auth)/register')}
        >
          <Text style={styles.registerText}>👤 Create Account</Text>
        </TouchableOpacity>
      </View>

      {/* Footer con copy */}
      <Text style={styles.footer}>Made with 💙 on Kubernetes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 36,
    fontFamily: "Pixel",
    color: "#00f0ff",
    marginBottom: 12,
    textShadowColor: "#0044ff",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#ccc",
    textAlign: "center",
    marginHorizontal: 20,
    marginBottom: 40,
    lineHeight: 22,
  },
  buttonContainer: {
    marginTop: "auto",
    marginBottom: 80,
    width: "100%",
    alignItems: "center",
  },
  button: {
    width: "85%",
    paddingVertical: 18,
    borderRadius: 14,
    backgroundColor: "#111",
    borderWidth: 2,
    borderColor: "#00f0ff",
    alignItems: "center",
    marginBottom: 18,
  },
  buttonText: {
    fontSize: 18,
    color: "#00f0ff",
    fontFamily: "Pixel",
    textAlign: "center",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    marginVertical: 10,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#333",
  },
  orText: {
    color: "#666",
    fontSize: 14,
    marginHorizontal: 10,
    fontFamily: "Pixel",
  },
  registerButton: {
    backgroundColor: "#111",
    borderColor: "#888", // gris arcade
  },
  registerText: {
    fontSize: 18,
    color: "#aaa", // más discreto que el login
    fontFamily: "Pixel",
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    bottom: 20,
    fontSize: 12,
    color: "#555",
    fontFamily: "Pixel",
    opacity: 0.8,
  },
});
