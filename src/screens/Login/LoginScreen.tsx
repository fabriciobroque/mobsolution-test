import React, { useState, useEffect } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import { useAuth } from "../../context/AuthContext";
import type { RootStackParamList } from "../../navigation";
import { styles } from "./LoginScreen.styles";

const schema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "Informe a senha"),
});
type FormData = z.infer<typeof schema>;

export default function LoginScreen() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { signIn } = useAuth();
  const { control, handleSubmit, formState: { errors, isSubmitting }, watch } =
    useForm<FormData>({ 
      resolver: zodResolver(schema),
      mode: "onChange",
    });
  const [showPwd, setShowPwd] = useState(false);
  
  // Debug: monitorar valores do formulário
  const emailValue = watch("email");
  const passwordValue = watch("password");
  
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Erros de validação:", errors);
    }
  }, [errors]);

  const onSubmit = async ({ email, password }: FormData) => {
    console.log("onSubmit chamado", { email, password });
    try {
      console.log("Tentando fazer login...");
      await signIn(email, password);
      console.log("Login realizado com sucesso!");
    } catch (e: any) {
      console.error("Erro no login:", e);
      
      // Verificar se é erro de credenciais incorretas
      const statusCode = e?.response?.status;
      const apiMessage = e?.response?.data?.mensagem || e?.response?.data?.message;
      
      let msg = "Erro ao efetuar login";
      
      // Se for erro 401 (Unauthorized) ou 400 (Bad Request) relacionado a credenciais
      if (statusCode === 401 || statusCode === 400) {
        msg = "Credenciais incorretas. Verifique seu email e senha.";
      } else if (apiMessage) {
        // Se a API retornar uma mensagem específica, usar ela
        msg = apiMessage;
      } else if (e?.message) {
        // Se houver uma mensagem de erro genérica
        msg = e.message;
      }
      
      Alert.alert("Erro", msg);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo(a) de volta!</Text>

        <Text style={styles.label}>Email</Text>
        <Controller
          control={control}
          name="email"
          defaultValue=""
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Insira seu email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
              style={styles.input}
            />
          )}
        />
        {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

        <Text style={styles.label}>Senha</Text>
        <Controller
          control={control}
          name="password"
          defaultValue=""
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Insira sua senha"
              secureTextEntry={!showPwd}
              value={value}
              onChangeText={onChange}
              style={styles.input}
            />
          )}
        />
        {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

        <TouchableOpacity onPress={() => setShowPwd((s) => !s)} style={styles.showPasswordButton}>
          <Text style={styles.showPasswordText}>{showPwd ? "Ocultar senha" : "Mostrar senha"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            console.log("Botão Entrar pressionado");
            console.log("Valores atuais:", { email: emailValue, password: passwordValue ? "***" : "(vazio)" });
            console.log("Erros de validação:", errors);
            
            // Chamar handleSubmit que já faz a validação
            handleSubmit(
              (data) => {
                console.log("Validação passou, chamando onSubmit com:", data);
                onSubmit(data);
              },
              (validationErrors) => {
                console.log("Validação falhou:", validationErrors);
                // Mostrar primeiro erro encontrado
                const firstError = Object.values(validationErrors)[0];
                if (firstError?.message) {
                  Alert.alert("Erro de validação", firstError.message);
                }
              }
            )();
          }}
          disabled={isSubmitting}
          style={[
            styles.submitButton,
            isSubmitting ? styles.submitButtonDisabled : styles.submitButtonEnabled,
          ]}
        >
          {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitButtonText}>Entrar</Text>}
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => navigation.navigate("ForgotPassword")} 
          style={styles.forgotPasswordButton}
        >
          <Text style={styles.forgotPasswordText}>Esqueci a senha</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
