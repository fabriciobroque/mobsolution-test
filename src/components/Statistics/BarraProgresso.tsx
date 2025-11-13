import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet } from "react-native";

interface BarraProgressoProps {
  porcentagem: number;
}

export const BarraProgresso: React.FC<BarraProgressoProps> = ({ porcentagem }) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: porcentagem,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [porcentagem, anim]);

  const widthInterpolada = anim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.barraContainer}>
      <View style={styles.barraBackground}>
        <Animated.View
          style={[
            styles.barraFill,
            {
              width: widthInterpolada,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  barraContainer: {
    marginTop: 4,
  },
  barraBackground: {
    height: 8,
    backgroundColor: "#EAEAEA",
    borderRadius: 4,
    overflow: "hidden",
  },
  barraFill: {
    height: "100%",
    backgroundColor: "#1C88FF",
    borderRadius: 4,
  },
});

