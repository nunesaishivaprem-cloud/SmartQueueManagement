import React from "react";
import { Text, View, StyleSheet } from "react-native";

const StatusBadge = ({ status }) => {
  const lower = status.toLowerCase();

  const getColor = () => {
    if (lower === "available") return { bg: "#dbeafe", color: "#1d4ed8" };
    if (lower === "busy") return { bg: "#e0e7ff", color: "#4338ca" };
    if (lower === "offline") return { bg: "#fee2e2", color: "#dc2626" };
    return { bg: "#e5e7eb", color: "#374151" };
  };

  const c = getColor();

  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.text, { color: c.color }]}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export default StatusBadge;
