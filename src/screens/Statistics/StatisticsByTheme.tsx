import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Modal,
} from "react-native";
import { listarTemas, EstatisticaTema } from "../../api/stats";
import { isTemaApagar } from "../../utils/formatters";
import { CardTema } from "../../components/Statistics/CardTema";
import { styles } from "./StatisticsByTheme.styles";

const filtrosENUM = [
  { label: "A Z", value: "A_Z" },
  { label: "Z A", value: "Z_A" },
  { label: "TEMA MAIS DOMINADO", value: "TEMA_MAIS_DOMINADO" },
  { label: "TEMA MENOS DOMINADO", value: "TEMA_MENOS_DOMINADO" },
  { label: "TEMA MAIS RESPONDIDO", value: "TEMA_MAIS_RESPONDIDO" },
  { label: "TEMA MENOS RESPONDIDO", value: "TEMA_MENOS_RESPONDIDO" },
];

export default function StatisticsByTheme() {
  const [filtro, setFiltro] = useState("A_Z");
  const [temas, setTemas] = useState<EstatisticaTema[]>([]);
  const [loading, setLoading] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const carregarTemas = async () => {
    try {
      setLoading(true);
      const data = await listarTemas(filtro);
      // Filtrar o tema "apagar este tema" (case insensitive)
      const temasFiltrados = Array.isArray(data) 
        ? data.filter((tema) => {
            return !isTemaApagar(tema.tema?.nome);
          })
        : [];
      setTemas(temasFiltrados);
    } catch (err) {
      console.error("❌ Erro ao carregar temas:", err);
      setTemas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarTemas();
  }, [filtro]);

  const keyExtractor = (item: EstatisticaTema) => {
    return item.tema?.id?.toString() || `tema-${Math.random()}`;
  };

  const renderItem = ({ item }: { item: EstatisticaTema }) => {
    return <CardTema item={item} />;
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Nenhum dado encontrado.</Text>
      </View>
    );
  };

  if (loading && temas.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1C88FF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Dropdown Ordenar */}
      <View style={styles.dropdownContainer}>
        <Text style={styles.labelOrdenar}>Ordenar</Text>
        <TouchableOpacity
          onPress={() => setDropdownVisible(true)}
          style={styles.dropdownButton}
        >
          <Text style={styles.dropdownText}>
            {filtrosENUM.find((f) => f.value === filtro)?.label || "Ordenar"}
          </Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>

        <Modal
          visible={dropdownVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setDropdownVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setDropdownVisible(false)}
          >
            <View style={styles.modalContent}>
              {filtrosENUM.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  onPress={() => {
                    setFiltro(item.value);
                    setDropdownVisible(false);
                  }}
                  style={[
                    styles.modalItem,
                    filtro === item.value && styles.modalItemSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.modalItemText,
                      filtro === item.value && styles.modalItemTextSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>

      {/* Lista de temas usando FlatList */}
      <FlatList
        data={temas}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
      />
    </View>
  );
}
