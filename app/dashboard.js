// app/dashboard.js
import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { db } from "../firebase/config";
import { collection, query, where, getDocs, doc, setDoc } from "firebase/firestore";
import * as Location from "expo-location";

export default function EmployeeDashboard() {
  const { employeeId } = useLocalSearchParams();
  const [projects, setProjects] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        console.log("Logged in Employee ID:", employeeId);

        const q = query(
          collection(db, "assignments"),
          where("employeeId", "==", employeeId)
        );

        const querySnapshot = await getDocs(q);
        console.log("Assignments fetched:", querySnapshot.size);

        if (querySnapshot.empty) {
          console.log("No projects found for this employee.");
          Alert.alert("No Projects", "No projects assigned to this employee.");
        }

        const projectsData = querySnapshot.docs.map(doc => {
          console.log("Project doc:", doc.id, doc.data());
          return doc.data();
        });

        setProjects(projectsData);
      } catch (err) {
        console.log("Error fetching projects:", err);
        Alert.alert("Error", "Failed to fetch projects.");
      }
    };

    if (employeeId) fetchProjects();
  }, [employeeId]);

  useEffect(() => {
    let interval;
    const sendLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Location permission not granted");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      await setDoc(doc(db, "locations", employeeId), {
        employeeId,
        lat: loc.coords.latitude,
        lng: loc.coords.longitude,
        updatedAt: new Date(),
      });
      console.log("Location updated:", loc.coords);
    };

    sendLocation();
    interval = setInterval(sendLocation, 30000);

    return () => clearInterval(interval);
  }, [employeeId]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        Employee ID: {employeeId}
      </Text>

      {projects.length === 0 ? (
        <Text>No projects assigned yet.</Text>
      ) : (
        <FlatList
          data={projects}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                borderWidth: 1,
                padding: 10,
                marginBottom: 10,
                borderRadius: 5,
              }}
            >
              <Text>Project ID: {item.projectId}</Text>
              <Text>Project Name: {item.projectName}</Text>
              <Text>Role: {item.role}</Text>
              <Text>Description: {item.description}</Text>
              <Text>Duration: {item.duration}</Text>
            </View>
          )}
        />
      )}

      <Button title="Logout" onPress={() => router.push("/")} />
    </View>
  );
}
