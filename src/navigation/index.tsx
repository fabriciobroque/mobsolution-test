import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useAuth } from "../context/AuthContext";
import LoginScreen from "../screens/Login/LoginScreen";
import StatisticsScreen from "../screens/Statistics/StatisticsScreen";
import ForgotPasswordScreen from "../screens/ForgotPassword/ForgotPasswordScreen";

export type RootStackParamList = {
  Login: undefined;
  Statistics: undefined;
  ForgotPassword: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { token, loading } = useAuth();

  useEffect(() => {
    console.log("AppNavigator - token mudou:", token ? "***" : null, "loading:", loading);
  }, [token, loading]);

  if (loading) {
    console.log("AppNavigator - ainda carregando...");
    return null; 
  }

  console.log("AppNavigator - renderizando com token:", token ? "presente" : "ausente");

  return (
    <NavigationContainer key={token ? 'authenticated' : 'unauthenticated'}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <Stack.Screen name="Statistics" component={StatisticsScreen} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
