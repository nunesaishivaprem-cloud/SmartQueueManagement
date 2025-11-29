import React from "react";
import { View, Text, ScrollView, StyleSheet, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InfoCard from "../components/InfoCard";
import DepartmentCard from "../components/DepartmentCard.jsx";

import { hospitalInfo } from "../data/hospitalInfo";
import { departments } from "../data/departments";


export default function DepartmentInfoScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <SafeAreaView>
      <Text style={styles.title}>Department Information</Text>
      </SafeAreaView>


      {/* Hospital Info Section */}
      <InfoCard hospital={hospitalInfo} />

      {/* Departments List */}
      {departments.map((dept) => (
        <DepartmentCard key={dept.id} department={dept} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F5F9FF",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
});
