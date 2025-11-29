import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Tag from "./Tag";
import DoctorCard from "./DoctorCard";

const DepartmentCard = ({ department }) => {
  return (
    <View style={[styles.card, { borderLeftColor: department.color }]}>
      <View style={styles.header}>
        <Text style={styles.icon}>🩺</Text>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{department.name}</Text>
          <Tag label={department.type} />
        </View>

        <Text style={styles.doctorCount}>👥 {department.doctors} Doctors</Text>
      </View>

      <View style={{ marginTop: 14 }}>
        <Text style={styles.sectionTitle}>Services Offered:</Text>
        <View style={styles.tagsRow}>
          {department.services.map((service) => (
            <Tag key={service} label={service} />
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Medical Staff ({department.staff.length})
      </Text>

      {department.staff.map((doc) => (
        <DoctorCard key={doc.name} doctor={doc} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 20,
    borderLeftWidth: 4,
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: 22,
    marginRight: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
  },
  doctorCount: {
    fontSize: 13,
    color: "#4b5563",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});

export default DepartmentCard;
