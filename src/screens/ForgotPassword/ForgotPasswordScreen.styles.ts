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
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 24,
  },
  description: {
    marginBottom: 16,
    fontSize: 16,
    color: "#333",
  },
  label: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  codeInputContainer: {
    flexDirection: "row",
    marginBottom: 16,
    justifyContent: "center",
  },
  codeInput: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 8,
  },
  codeInputLast: {
    marginRight: 0,
  },
  testCodeButton: {
    alignSelf: "center",
    marginBottom: 16,
  },
  testCodeText: {
    color: "#0a6bcb",
    fontSize: 14,
  },
  button: {
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonEnabled: {
    backgroundColor: "#0a6bcb",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  passwordRequirementsTitle: {
    marginBottom: 12,
    fontSize: 14,
    fontWeight: "600",
  },
  requirementItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  requirementIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  requirementText: {
    fontSize: 14,
  },
  requirementTextValid: {
    color: "#4CAF50",
  },
  requirementTextInvalid: {
    color: "#F44336",
  },
  successContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  successIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#0a6bcb",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  successIcon: {
    fontSize: 48,
    color: "#fff",
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  successMessage: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  successButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: "#0a6bcb",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 48,
  },
  successButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  backToLoginButton: {
    alignSelf: "center",
    marginTop: 32,
  },
  backToLoginText: {
    color: "#4b5563",
  },
});

