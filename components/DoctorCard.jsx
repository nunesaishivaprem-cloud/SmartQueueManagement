import React from "react";
import { View, Text, StyleSheet } from "react-native";
import StatusBadge from "./StatusBadge";

const DoctorCard = ({ doctor }) => {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 22 }}>👤</Text>
        </View>

        <View>
          <Text style={styles.name}>{doctor.name}</Text>
          <Text style={styles.role}>{doctor.role}</Text>
          <Text style={styles.exp}>{doctor.exp}</Text>
        </View>
      </View>

      <StatusBadge status={doctor.status} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    backgroundColor: "#eef3ff",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1f2937",
  },
  role: {
    fontSize: 13,
    color: "#4b5563",
  },
  exp: {
    fontSize: 12,
    color: "#6b7280",
  },
});

export default DoctorCard;
