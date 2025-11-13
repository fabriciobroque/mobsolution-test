import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  titleContainer: {
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  tabTextActive: {
    color: "#007AFF",
  },
  tabTextInactive: {
    color: "#666",
  },
  tabIndicator: {
    marginTop: 4,
    height: 2,
    backgroundColor: "#007AFF",
    width: "100%",
  },
  contentContainer: {
    flex: 1,
    padding: 16,
    paddingTop: 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  statisticItem: {
    paddingVertical: 12,
  },
  statisticItemWithBorder: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#EAEAEA",
  },
  statisticRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statisticLabel: {
    fontSize: 14,
    color: "#000",
    lineHeight: 20,
  },
  statisticLabelFlex: {
    fontSize: 14,
    color: "#000",
    lineHeight: 20,
    flex: 1,
  },
  statisticValue: {
    fontSize: 14,
    color: "#000",
    lineHeight: 20,
    fontWeight: "600",
  },
  statisticValueRight: {
    fontSize: 14,
    color: "#000",
    lineHeight: 20,
    fontWeight: "600",
    textAlign: "right",
    marginLeft: 8,
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    color: "#666",
    fontSize: 16,
  },
  logoutButtonContainer: {
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  logoutButtonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 10,
    shadowColor: "#FF3B30",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoutButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    letterSpacing: 0.5,
  },
});

