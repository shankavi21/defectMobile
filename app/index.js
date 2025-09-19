// app/index.js
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { db } from "../firebase/config";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useRouter } from "expo-router";

export default function EmployeeLogin() {
  const [employeeName, setEmployeeName] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!employeeName || !accessCode) {
      Alert.alert("Error", "Please enter Employee Name and Access Code");
      return;
    }

    try {
      // Query Firestore employees collection
      const q = query(
        collection(db, "employees"),
        where("name", "==", employeeName),
        where("accessCode", "==", accessCode)
      );

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        // Get Firestore document ID (auto-generated)
        const employeeDoc = querySnapshot.docs[0];
        const employeeId = employeeDoc.id;

        console.log("Login success. Employee ID:", employeeId);

        // Navigate to dashboard with Firestore ID
        router.push({
          pathname: "/dashboard",
          params: { employeeId },
        });
      } else {
        Alert.alert("Error", "Invalid Employee Name or Access Code");
      }
    } catch (err) {
      console.log("Login error:", err);
      Alert.alert("Error", "Something went wrong during login.");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, textAlign: "center", marginBottom: 20 }}>
        Employee Login
      </Text>

      <TextInput
        placeholder="Employee Name"
        value={employeeName}
        onChangeText={setEmployeeName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Access Code"
        value={accessCode}
        onChangeText={setAccessCode}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
