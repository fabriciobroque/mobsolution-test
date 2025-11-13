import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 64,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
  },
  errorText: {
    color: "red",
    marginBottom: 12,
  },
  showPasswordButton: {
    alignSelf: "flex-end",
    marginBottom: 16,
  },
  showPasswordText: {
    color: "#0a6bcb",
  },
  submitButton: {
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonEnabled: {
    backgroundColor: "#0a6bcb",
  },
  submitButtonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  forgotPasswordButton: {
    alignSelf: "center",
    marginTop: 16,
  },
  forgotPasswordText: {
    color: "#4b5563",
  },
});

