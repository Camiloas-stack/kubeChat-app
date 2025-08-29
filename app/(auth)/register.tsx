import { router } from 'expo-router';
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

const { width, height } = Dimensions.get('window');

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <Image
          source={require("../../assets/images/icon-solo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Título */}
        <Text style={styles.title}>KubeChat</Text>
        <Text style={styles.subtitle}>
          👤 Crea tu cuenta y únete a la red de nodos.
        </Text>

        {/* Inputs */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor="#777"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#777"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#777"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor="#777"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>
        </View>

        {/* Botón de registro */}
        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Text style={styles.buttonText}>⚡ Create Account</Text>
        </TouchableOpacity>

        {/* Link para volver al login */}
        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text style={styles.loginLink}>Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Copy */}
      <Text style={styles.footer}>Made with 💙 on Kubernetes</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: height * 0.05,
    paddingBottom: height * 0.1,
  },
  logo: {
    width: width * 0.3,
    height: width * 0.3,
    marginBottom: height * 0.02,
  },
  title: {
    fontSize: width * 0.08,
    fontFamily: "Pixel",
    color: "#00f0ff",
    marginBottom: height * 0.01,
    textShadowColor: "#0044ff",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  subtitle: {
    fontSize: width * 0.04,
    color: "#ccc",
    textAlign: "center",
    marginBottom: height * 0.03,
    lineHeight: width * 0.06,
    paddingHorizontal: width * 0.05,
  },
  inputContainer: {
    width: width * 0.9,
    marginBottom: height * 0.02,
  },
  inputWrapper: {
    marginBottom: height * 0.02,
  },
  inputLabel: {
    color: "#00f0ff",
    fontSize: width * 0.04,
    fontFamily: "Pixel",
    marginBottom: height * 0.01,
    paddingLeft: width * 0.02,
  },
  input: {
    backgroundColor: "#111",
    borderWidth: 2,
    borderColor: "#00f0ff",
    borderRadius: width * 0.03,
    color: "#fff",
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.04,
    fontSize: width * 0.045,
    fontFamily: "Pixel",
  },
  button: {
    width: width * 0.9,
    paddingVertical: height * 0.02,
    borderRadius: width * 0.03,
    backgroundColor: "#111",
    borderWidth: 2,
    borderColor: "#ff00aa",
    alignItems: "center",
    marginVertical: height * 0.02,
  },
  buttonText: {
    fontSize: width * 0.045,
    color: "#ff00aa",
    fontFamily: "Pixel",
  },
  loginText: {
    marginTop: height * 0.02,
    fontSize: width * 0.035,
    color: "#777",
    fontFamily: "Pixel",
  },
  loginLink: {
    color: "#00f0ff",
  },
  footer: {
    position: "absolute",
    bottom: height * 0.02,
    fontSize: width * 0.03,
    color: "#555",
    fontFamily: "Pixel",
    opacity: 0.8,
    alignSelf: "center",
  },
});
