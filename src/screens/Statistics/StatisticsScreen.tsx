import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { buscarEstatisticas, listarTemas } from "../../api/stats";
import { useAuth } from "../../context/AuthContext";
import { formatarNomeTema, isTemaApagar } from "../../utils/formatters";
import StatisticsByTheme from "./StatisticsByTheme";
import { styles } from "./StatisticsScreen.styles";

export default function StatisticsScreen() {
  const { signOut } = useAuth();
  
  // controla aba ativa
  const [aba, setAba] = useState<"GERAL" | "TEMA">("GERAL");

  // controla dados gerais
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<any>(null);
  const [temaMenosDominadoFinal, setTemaMenosDominadoFinal] = useState<string | null>(null);

  // animação para o botão
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // busca dados gerais
  const carregarDados = async () => {
    try {
      setLoading(true);
      const resultado = await buscarEstatisticas();
      setDados(resultado);
      
      // Verificar se o tema menos dominado é "Apagar Esse Tema"
      if (isTemaApagar(resultado?.temaMenosDominado?.nome)) {
        // Buscar lista de temas ordenada por menos dominado
        try {
          const temas = await listarTemas("TEMA_MENOS_DOMINADO");
          // Filtrar o tema "Apagar Esse Tema" e pegar o primeiro (que será o segundo menos dominado)
          const temasFiltrados = temas.filter((tema) => {
            return !isTemaApagar(tema.tema?.nome);
          });
          
          if (temasFiltrados.length > 0) {
            setTemaMenosDominadoFinal(formatarNomeTema(temasFiltrados[0].tema?.nome));
          } else {
            setTemaMenosDominadoFinal("--");
          }
        } catch (err) {
          console.error("❌ Erro ao buscar segundo tema menos dominado:", err);
          setTemaMenosDominadoFinal("--");
        }
      } else {
        setTemaMenosDominadoFinal(null); // Usar o tema original
      }
    } catch (err) {
      console.error("❌ Erro ao buscar estatísticas:", err);
      Alert.alert("Erro", "Não foi possível carregar as estatísticas gerais.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  // função de logout
  const handleLogout = async () => {
    try {
      // Limpar dados do contexto e AsyncStorage
      // O AppNavigator detectará automaticamente a mudança do token
      // e redirecionará para a tela de Login
      await signOut();
    } catch (error) {
      console.error("❌ Erro ao fazer logout:", error);
      Alert.alert("Erro", "Não foi possível fazer logout. Tente novamente.");
    }
  };

  // animação de press do botão
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* Título */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          Minhas estatísticas
        </Text>
      </View>

      {/* Cabeçalho com abas */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          onPress={() => setAba("GERAL")}
          style={styles.tab}
        >
          <Text
            style={[
              styles.tabText,
              aba === "GERAL" ? styles.tabTextActive : styles.tabTextInactive,
            ]}
          >
            Visão geral
          </Text>
          {aba === "GERAL" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setAba("TEMA")}
          style={styles.tab}
        >
          <Text
            style={[
              styles.tabText,
              aba === "TEMA" ? styles.tabTextActive : styles.tabTextInactive,
            ]}
          >
            Por tema
          </Text>
          {aba === "TEMA" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      {/* CONTEÚDO */}
      {aba === "GERAL" ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.contentContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#007AFF" />
            </View>
          ) : dados ? (
            <View>
              <View style={styles.statisticItem}>
                <View style={styles.statisticRow}>
                  <Text style={styles.statisticLabel}>
                    Total de questões respondidas
                  </Text>
                  <Text style={styles.statisticValue}>
                    {dados.qtdRespondidas}
                  </Text>
                </View>
              </View>

              <View style={styles.statisticItemWithBorder}>
                <View style={styles.statisticRow}>
                  <Text style={styles.statisticLabel}>
                    Questões corretas
                  </Text>
                  <Text style={styles.statisticValue}>
                    {dados.qtdAcertos}
                  </Text>
                </View>
              </View>

              <View style={styles.statisticItemWithBorder}>
                <View style={styles.statisticRow}>
                  <Text style={styles.statisticLabel}>
                    Erros
                  </Text>
                  <Text style={styles.statisticValue}>
                    {dados.qtdErros}
                  </Text>
                </View>
              </View>

              <View style={styles.statisticItemWithBorder}>
                <View style={styles.statisticRow}>
                  <Text style={styles.statisticLabel}>
                    Média de acertos
                  </Text>
                  <Text style={styles.statisticValue}>
                    {dados.qtdRespondidas > 0 
                      ? Math.round((dados.qtdAcertos / dados.qtdRespondidas) * 100) 
                      : 0}%
                  </Text>
                </View>
              </View>

              <View style={styles.statisticItemWithBorder}>
                <View style={styles.statisticRow}>
                  <Text style={styles.statisticLabelFlex}>
                    Tema mais dominado
                  </Text>
                  <Text style={styles.statisticValueRight}>
                    {formatarNomeTema(dados.temaDominado?.nome)}
                  </Text>
                </View>
              </View>

              <View style={styles.statisticItemWithBorder}>
                <View style={styles.statisticRow}>
                  <Text style={styles.statisticLabelFlex}>
                    Tema menos dominado
                  </Text>
                  <Text style={styles.statisticValueRight}>
                    {temaMenosDominadoFinal !== null 
                      ? temaMenosDominadoFinal 
                      : formatarNomeTema(dados.temaMenosDominado?.nome)}
                  </Text>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum dado encontrado.</Text>
            </View>
          )}

          <TouchableOpacity
            onPress={handleLogout}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.9}
            style={styles.logoutButtonContainer}
          >
            <Animated.View
              style={{
                transform: [{ scale: scaleAnim }],
              }}
            >
              <LinearGradient
                colors={["#FF3B30", "#FF6B5A", "#FF3B30"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.logoutButtonGradient}
              >
                <Text style={styles.logoutButtonText}>
                  SAIR
                </Text>
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <StatisticsByTheme />
      )}
    </View>
  );
}
