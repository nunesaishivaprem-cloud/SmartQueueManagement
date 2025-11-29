import React from "react";
import { Text, View, StyleSheet } from "react-native";

const Tag = ({ label, bg = "#e8f0ff", color = "#1b74ff" }) => {
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: "500",
  },
});

export default Tag;
