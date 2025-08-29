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

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Modifica el return para añadir un View contenedor adicional
  return (
    <View style={styles.mainContainer}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentWrapper}>
            {/* Logo */}
            <Image
              source={require("../../assets/images/icon-solo.png")}
              style={styles.logo}
              resizeMode="contain"
            />

            {/* Título */}
            <Text style={styles.title}>KubeChat</Text>
            <Text style={styles.subtitle}>
              🔒 Ingresa tus credenciales para continuar.
            </Text>

            {/* Inputs */}
            <View style={styles.inputContainer}>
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
                  autoComplete="email"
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
            </View>

            {/* Forgot Password */}
            <TouchableOpacity 
              style={styles.forgotPassword}
              onPress={() => {/* Add forgot password logic */}}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Botón de login */}
            <TouchableOpacity 
              style={styles.button} 
              activeOpacity={0.8}
              onPress={() => {/* Add login logic */}}
            >
              <Text style={styles.buttonText}>🚀 Login</Text>
            </TouchableOpacity>

            {/* Footer con registro */}
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text style={styles.registerText}>
                {"Don't have an account?  "}
                <Text style={styles.registerLink}>Create one</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      
      {/* Movemos el footer fuera del KeyboardAvoidingView */}
      <View style={styles.footerContainer}>
        <Text style={styles.footer}>Made with 💙 on Kubernetes</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.05,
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
    marginBottom: height * 0.04,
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
  forgotPassword: {
    alignSelf: "flex-end",
    marginRight: width * 0.05,
    marginBottom: height * 0.03,
  },
  forgotPasswordText: {
    color: "#666",
    fontSize: width * 0.035,
    fontFamily: "Pixel",
  },
  button: {
    width: width * 0.9,
    paddingVertical: height * 0.02,
    borderRadius: width * 0.03,
    backgroundColor: "#111",
    borderWidth: 2,
    borderColor: "#39ff14",
    alignItems: "center",
    marginBottom: height * 0.02,
  },
  buttonText: {
    fontSize: width * 0.045,
    color: "#39ff14",
    fontFamily: "Pixel",
  },
  registerText: {
    marginTop: height * 0.02,
    fontSize: width * 0.035,
    color: "#777",
    fontFamily: "Pixel",
  },
  registerLink: {
    color: "#00f0ff",
  },
  footerContainer: {
    paddingBottom: height * 0.02,
    paddingTop: height * 0.01,
    backgroundColor: "#000",
  },
  footer: {
    fontSize: width * 0.03,
    color: "#555",
    fontFamily: "Pixel",
    opacity: 0.8,
    textAlign: 'center',
  },
});
