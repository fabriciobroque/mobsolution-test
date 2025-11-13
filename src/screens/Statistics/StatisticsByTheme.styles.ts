import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    backgroundColor: "#F5F5F5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dropdownContainer: {
    marginBottom: 20,
  },
  labelOrdenar: {
    fontSize: 14,
    color: "#000",
    marginBottom: 8,
    fontWeight: "500",
  },
  dropdownButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D8D8D8",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#FFF",
  },
  dropdownText: {
    fontSize: 16,
    color: "#333",
    textAlign: "left",
  },
  dropdownArrow: {
    fontSize: 12,
    color: "#666",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    width: "80%",
    maxWidth: 300,
    paddingVertical: 8,
  },
  modalItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#FFF",
  },
  modalItemSelected: {
    backgroundColor: "#F0F8FF",
  },
  modalItemText: {
    fontSize: 16,
    color: "#333",
  },
  modalItemTextSelected: {
    color: "#1C88FF",
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    color: "#666",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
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
  nomeTema: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    lineHeight: 22,
  },
  linhaEstatistica: {
    marginBottom: 12,
  },
  textoEstatistica: {
    fontSize: 14,
    color: "#000",
    lineHeight: 20,
    marginBottom: 8,
  },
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
  percentualAcertos: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
});

