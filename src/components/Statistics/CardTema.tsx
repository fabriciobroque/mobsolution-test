import React from "react";
import { View, Text } from "react-native";
import { EstatisticaTema } from "../../api/stats";
import { formatarNomeTema } from "../../utils/formatters";
import { BarraProgresso } from "./BarraProgresso";
import { IconPlaceholder } from "./IconPlaceholder";
import { styles } from "../../screens/Statistics/StatisticsByTheme.styles";

interface CardTemaProps {
  item: EstatisticaTema;
}

export const CardTema: React.FC<CardTemaProps> = ({ item }) => {
  const nomeTema = formatarNomeTema(item.tema?.nome);
  
  // Usar valores "Geral" quando necessário, com fallback para 0
  const qtdRespondidasGeral = item.qtdRespondidasGeral ?? 0;
  const qtdAcertosGeral = item.qtdAcertosGeral ?? 0;
  const qtdTotaisQuestoes = item.qtdTotaisQuestoes ?? 0;

  // Calcular porcentagens conforme especificado
  // progressoRespondidas = qtdRespondidasGeral / qtdTotaisQuestoes
  const progressoRespondidas = qtdTotaisQuestoes > 0 
    ? (qtdRespondidasGeral / qtdTotaisQuestoes) * 100 
    : 0;
  
  // progressoAcertos = qtdAcertosGeral / qtdTotaisQuestoes
  const progressoAcertos = qtdTotaisQuestoes > 0 
    ? (qtdAcertosGeral / qtdTotaisQuestoes) * 100 
    : 0;

  // percentual = qtdAcertosGeral / qtdRespondidasGeral * 100
  const percentual = qtdRespondidasGeral > 0 
    ? Math.round((qtdAcertosGeral / qtdRespondidasGeral) * 100) 
    : 0;

  return (
    <View style={styles.card}>
      {/* Linha superior: Ícone + Nome do tema */}
      <View style={styles.headerCard}>
        <IconPlaceholder />
        <Text style={styles.nomeTema} numberOfLines={2}>
          {nomeTema}
        </Text>
      </View>

      {/* Linha 2: Total de questões respondidas */}
      <View style={styles.linhaEstatistica}>
        <Text style={styles.textoEstatistica}>
          {qtdRespondidasGeral}/{qtdTotaisQuestoes} total de questões respondidas
        </Text>
        <BarraProgresso porcentagem={Math.round(progressoRespondidas)} />
      </View>

      {/* Linha 3: Respostas corretas */}
      <View style={styles.linhaEstatistica}>
        <Text style={styles.textoEstatistica}>
          {qtdAcertosGeral}/{qtdTotaisQuestoes} respostas corretas
        </Text>
        <BarraProgresso porcentagem={Math.round(progressoAcertos)} />
      </View>

      {/* Percentual de acertos */}
      <Text style={styles.percentualAcertos}>
        {percentual}% de acertos
      </Text>
    </View>
  );
};

