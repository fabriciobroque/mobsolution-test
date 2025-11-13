import React from "react";
import { View, StyleSheet } from "react-native";

export const IconPlaceholder: React.FC = () => {
  return (
    <View style={styles.iconePlaceholder}>
      <View style={styles.iconeOutline}>
        {/* Ícone de contorno simples - similar ao Figma */}
        <View style={styles.iconeShape}>
          <View style={styles.iconeLine1} />
          <View style={styles.iconeLine2} />
          <View style={styles.iconeLine3} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  iconePlaceholder: {
    width: 32,
    height: 32,
    borderRadius: 6,
    marginRight: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
  },
  iconeOutline: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  iconeShape: {
    width: 20,
    height: 20,
    position: "relative",
  },
  iconeLine1: {
    position: "absolute",
    width: 16,
    height: 1,
    backgroundColor: "#000000",
    top: 6,
    left: 2,
  },
  iconeLine2: {
    position: "absolute",
    width: 12,
    height: 1,
    backgroundColor: "#000000",
    top: 10,
    left: 4,
  },
  iconeLine3: {
    position: "absolute",
    width: 14,
    height: 1,
    backgroundColor: "#000000",
    top: 14,
    left: 3,
  },
});

