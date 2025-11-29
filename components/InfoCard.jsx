import React from "react";
import { View, Text, StyleSheet } from "react-native";

const InfoCard = ({ hospital }) => {
  return (
    <View style={styles.card}>
      {/* Title */}
      <Text style={styles.sectionTitle}>🏥 Hospital Information</Text>

      {/* Location */}
      <View style={styles.row}>
        <Text style={styles.label}>📍 Location</Text>
      </View>
      <Text style={styles.value}>{hospital.location}</Text>

      {/* Contact */}
      <View style={[styles.row, { marginTop: 15 }]}>
        <Text style={styles.label}>📞 Contact Information</Text>
      </View>
      <Text style={styles.value}>General: {hospital.contact.general}</Text>
      <Text style={styles.value}>Emergency: {hospital.contact.emergency}</Text>
      <Text style={styles.value}>Email: {hospital.contact.email}</Text>

      {/* Operating Hours */}
      <View style={[styles.row, { marginTop: 15 }]}>
        <Text style={styles.label}>⏰ Operating Hours</Text>
      </View>
      <Text style={styles.value}>
        General Services: {hospital.hours.general}
      </Text>
      <Text style={styles.value}>
        Emergency Services: {hospital.hours.emergency}
      </Text>

      {/* Specializations */}
      <View style={[styles.row, { marginTop: 15 }]}>
        <Text style={styles.label}>⚕️ Specializations</Text>
      </View>

      <View style={styles.specializations}>
        {hospital.specializations.map((spec, index) => (
          <View key={index} style={styles.badge}>
            <Text style={styles.badgeText}>{spec}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default InfoCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
    color: "#1b1b1b",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3b3b3b",
  },

  value: {
    fontSize: 14,
    color: "#555",
    marginLeft: 5,
    marginBottom: 3,
  },

  specializations: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },

  badge: {
    backgroundColor: "#e6f0ff",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  badgeText: {
    color: "#0057ff",
    fontSize: 13,
    fontWeight: "600",
  },
});
