import React, { useState, useEffect, useRef } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView, NativeSyntheticEvent, TextInputKeyPressEventData } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import type { RootStackParamList } from "../../navigation";
import { solicitarRecuperacao, validarCodigo, redefinirSenha } from "../../api/auth";
import { styles } from "./ForgotPasswordScreen.styles";

type PasswordRequirements = {
  minLength: boolean;
  hasNumber: boolean;
  hasLetter: boolean;
  hasSpecialChar: boolean;
};

export default function ForgotPasswordScreen() {
  const nav = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState(["", "", "", "", ""]);
  const [novaSenha, setNovaSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordReqs, setPasswordReqs] = useState<PasswordRequirements>({
    minLength: false,
    hasNumber: false,
    hasLetter: false,
    hasSpecialChar: false,
  });

  // Refs para os 5 campos de código
  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleRecuperar = async () => {
    try {
      setLoading(true);
      const res = await solicitarRecuperacao(email);
      Alert.alert("Sucesso", res.mensagem || "Token enviado!");
      setStep(2);
    } catch (e: any) {
      Alert.alert("Erro", e?.response?.data?.mensagem || e?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleValidar = async () => {
    // Concatenar o código dos 5 campos
    const codigoParaValidar = codigo.join("");
    
    // Validar se o código tem 5 dígitos
    if (codigoParaValidar.length < 5) {
      Alert.alert("Código inválido", "O código informado está incorreto. Tente novamente.");
      return;
    }
    
    try {
      setLoading(true);
      
      // Fazer POST para /conexao/perfil/smsValidar
      const res = await validarCodigo(email, codigoParaValidar);
      
      // Decodificar mensagem removendo "+"
      const mensagem = res.mensagem 
        ? (typeof res.mensagem === 'string' 
            ? res.mensagem.replace(/\+/g, " ") 
            : res.mensagem)
        : "";
      
      // Verificar se a resposta indica erro
      // Se error === false → navegar para próxima tela
      // Se error === true ou undefined → exibir alerta de erro sem navegar
      if (res.error === false) {
        // Código válido - exibir alerta de sucesso e navegar
        Alert.alert("Sucesso", mensagem || "Código validado com sucesso!");
        setStep(3);
      } else {
        // Código inválido (error === true ou undefined) - exibir alerta e NÃO navegar
        Alert.alert(
          "Código inválido",
          "O código informado está incorreto. Tente novamente."
        );
      }
    } catch (e: any) {
      // Capturar erros reais da API
      console.error("❌ Erro ao validar código:", e);
      
      // Decodificar mensagem de erro se existir
      let mensagemErro = "Erro ao validar o código. Tente novamente.";
      
      if (e?.response?.data?.mensagem) {
        const msgApi = e.response.data.mensagem;
        mensagemErro = typeof msgApi === 'string' 
          ? msgApi.replace(/\+/g, " ")
          : msgApi;
      } else if (e?.response?.data?.message) {
        const msgApi = e.response.data.message;
        mensagemErro = typeof msgApi === 'string' 
          ? msgApi.replace(/\+/g, " ")
          : msgApi;
      }
      
      Alert.alert("Erro", mensagemErro);
      // NÃO navegar em caso de erro
    } finally {
      setLoading(false);
    }
  };

  // Função para lidar com mudança de texto em cada campo
  const handleCodeChange = (text: string, index: number) => {
    // Aceitar apenas números e limitar a 1 caractere
    const numericText = text.replace(/[^0-9]/g, "").slice(0, 1);
    
    const newCodigo = [...codigo];
    newCodigo[index] = numericText;
    setCodigo(newCodigo);

    // Se digitou um caractere, mover para o próximo campo
    if (numericText.length === 1 && index < 4) {
      inputRefs[index + 1].current?.focus();
    }
  };

  // Função para lidar com backspace
  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === "Backspace") {
      if (codigo[index]) {
        // Se o campo tem conteúdo, limpar o campo atual
        const newCodigo = [...codigo];
        newCodigo[index] = "";
        setCodigo(newCodigo);
      } else if (index > 0) {
        // Se o campo está vazio e pressionou backspace, voltar ao campo anterior
        inputRefs[index - 1].current?.focus();
      }
    }
  };

  // Verificar se todos os campos estão preenchidos
  const codigoCompleto = codigo.every((digit) => digit !== "") && codigo.join("").length === 5;

  // Focar automaticamente no primeiro campo quando entrar no step 2
  useEffect(() => {
    if (step === 2) {
      // Pequeno delay para garantir que o componente está montado
      setTimeout(() => {
        inputRefs[0].current?.focus();
      }, 100);
    } else {
      // Limpar código quando sair do step 2
      setCodigo(["", "", "", "", ""]);
    }
  }, [step]);

  // Validar pré-requisitos da senha
  useEffect(() => {
    if (step === 3 && novaSenha) {
      setPasswordReqs({
        minLength: novaSenha.length >= 8,
        hasNumber: /\d/.test(novaSenha),
        hasLetter: /[a-zA-Z]/.test(novaSenha),
        hasSpecialChar: /[!@#$%^&*]/.test(novaSenha),
      });
    }
  }, [novaSenha, step]);

  const handleRedefinir = async () => {
    // Validar se todos os pré-requisitos foram atendidos
    const allValid = Object.values(passwordReqs).every((req) => req === true);
    
    if (!allValid) {
      Alert.alert("Erro", "A senha não atende a todos os pré-requisitos.");
      return;
    }

    // Código fixo "12345" conforme especificação do teste
    const codigoParaRedefinir = codigo.join("") || "12345";

    try {
      setLoading(true);
      console.log("🔄 Redefinindo senha:", { email, codigo: codigoParaRedefinir, senhaLength: novaSenha.length });
      const res = await redefinirSenha(email, codigoParaRedefinir, novaSenha);
      console.log("✅ Senha redefinida com sucesso:", res);
      // Ir para tela de sucesso ao invés de mostrar alert e redirecionar
      setStep(4);
    } catch (e: any) {
      console.error("❌ Erro ao redefinir senha:", e);
      console.error("📋 Detalhes do erro:", {
        message: e?.message,
        status: e?.response?.status,
        data: e?.response?.data,
      });
      Alert.alert("Erro", e?.response?.data?.mensagem || e?.response?.data?.message || e?.message || "Erro ao redefinir senha");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Esqueci a senha</Text>

        {step === 1 && (
          <>
            <Text style={styles.description}>
              Esqueceu a senha? Insira seu e-mail para enviarmos um código de redefinição de senha
            </Text>
            <Text style={styles.label}>Insira seu email</Text>
            <TextInput
              placeholder="Insira seu email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />

            <TouchableOpacity
              onPress={handleRecuperar}
              disabled={!email || loading}
              style={[
                styles.button,
                !email || loading ? styles.buttonDisabled : styles.buttonEnabled,
              ]}
            >
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Enviar código</Text>}
            </TouchableOpacity>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={styles.label}>Verifique o código. Verifique o código que enviamos para o email {email.replace(/(.{2})(.*)(@.*)/, "$1****$3")}</Text>
            <View style={styles.codeInputContainer}>
              {[0, 1, 2, 3, 4].map((index) => (
                <TextInput
                  key={index}
                  ref={inputRefs[index]}
                  style={[
                    styles.codeInput,
                    index === 4 && styles.codeInputLast,
                  ]}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={codigo[index]}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                />
              ))}
            </View>
            <TouchableOpacity
              onPress={() => {
                setCodigo(["1", "2", "3", "4", "5"]);
                // Focar no primeiro campo após preencher
                setTimeout(() => {
                  inputRefs[0].current?.focus();
                }, 100);
              }}
              style={styles.testCodeButton}
            >
              <Text style={styles.testCodeText}>Usar código de teste: 12345</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleValidar}
              disabled={!codigoCompleto || loading}
              style={[
                styles.button,
                !codigoCompleto || loading ? styles.buttonDisabled : styles.buttonEnabled,
              ]}
            >
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Validar código</Text>}
            </TouchableOpacity>
          </>
        )}

        {step === 3 && (
          <ScrollView>
            <Text style={[styles.label, { fontSize: 16, fontWeight: "600" }]}>Redefina sua senha</Text>
            <Text style={[styles.description, { marginBottom: 16, color: "#666" }]}>Sua nova senha deve ser diferente de senhas utilizadas previamente</Text>
            
            <Text style={styles.label}>Insira nova sua senha</Text>
            <TextInput
              placeholder="Nova senha"
              secureTextEntry
              value={novaSenha}
              onChangeText={setNovaSenha}
              style={styles.input}
            />

            <Text style={styles.passwordRequirementsTitle}>Pré-requisitos:</Text>
            
            <View style={{ marginBottom: 16 }}>
              <View style={styles.requirementItem}>
                <Text style={styles.requirementIcon}>{passwordReqs.minLength ? "✓" : "✗"}</Text>
                <Text style={[styles.requirementText, passwordReqs.minLength ? styles.requirementTextValid : styles.requirementTextInvalid]}>
                  Conter pelo menos 8 caracteres
                </Text>
              </View>
              
              <View style={styles.requirementItem}>
                <Text style={styles.requirementIcon}>{passwordReqs.hasNumber ? "✓" : "✗"}</Text>
                <Text style={[styles.requirementText, passwordReqs.hasNumber ? styles.requirementTextValid : styles.requirementTextInvalid]}>
                  Conter pelo menos um número
                </Text>
              </View>
              
              <View style={styles.requirementItem}>
                <Text style={styles.requirementIcon}>{passwordReqs.hasLetter ? "✓" : "✗"}</Text>
                <Text style={[styles.requirementText, passwordReqs.hasLetter ? styles.requirementTextValid : styles.requirementTextInvalid]}>
                  Conter pelo menos uma letra
                </Text>
              </View>
              
              <View style={styles.requirementItem}>
                <Text style={styles.requirementIcon}>{passwordReqs.hasSpecialChar ? "✓" : "✗"}</Text>
                <Text style={[styles.requirementText, passwordReqs.hasSpecialChar ? styles.requirementTextValid : styles.requirementTextInvalid]}>
                  Conter pelo menos um caractere especial (!@#$%^&*)
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleRedefinir}
              disabled={!novaSenha || loading || !Object.values(passwordReqs).every((req) => req === true)}
              style={[
                styles.button,
                Object.values(passwordReqs).every((req) => req === true) && !loading ? styles.buttonEnabled : styles.buttonDisabled,
              ]}
            >
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Redefinir senha</Text>}
            </TouchableOpacity>
          </ScrollView>
        )}

        {step === 4 && (
          <View style={styles.successContainer}>
            <View style={styles.successIconContainer}>
              <Text style={styles.successIcon}>✓</Text>
            </View>
            
            <Text style={styles.successTitle}>
              Senha redefinida!
            </Text>
            
            <Text style={styles.successMessage}>
              Sua senha foi redefinida com sucesso. Clique abaixo para fazer o login
            </Text>

            <TouchableOpacity
              onPress={() => nav.replace("Login")}
              style={styles.successButton}
            >
              <Text style={styles.successButtonText}>Login</Text>
            </TouchableOpacity>
          </View>
        )}

        {step !== 4 && (
          <TouchableOpacity onPress={() => nav.replace("Login")} style={styles.backToLoginButton}>
            <Text style={styles.backToLoginText}>Voltar ao login</Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
