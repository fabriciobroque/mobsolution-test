import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { acessar, LoginSuccess } from "../api/auth";

type AuthState = {
  token: string | null;
  user: Omit<LoginSuccess, "token"> | null;
  loading: boolean;
};

type AuthContextType = AuthState & {
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({} as any);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({ token: null, user: null, loading: true });

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem("@auth");
      if (raw) {
        const parsed = JSON.parse(raw) as AuthState;
        setState({ ...parsed, loading: false });
      } else {
        setState((s) => ({ ...s, loading: false }));
      }
    })();
  }, []);

  const signIn = async (email: string, password: string) => {
    console.log("🔐 AuthContext.signIn:", { email, password: "***" });
    try {
      const data = await acessar({ email, password });
      console.log("✅ Login realizado com sucesso");
      console.log("📋 Estrutura da resposta:", JSON.stringify(data, null, 2));
      console.log("🔑 Token encontrado?", !!data.token);
      console.log("🔑 Valor do token:", data.token ? `${data.token.substring(0, 20)}...` : "null/undefined");
      
      if (!data.token) {
        console.error("❌ Token não encontrado na resposta da API!");
        console.error("📋 Chaves disponíveis:", Object.keys(data));
        // Se não há token, provavelmente as credenciais estão incorretas
        const error: any = new Error("Credenciais incorretas");
        error.response = { status: 401 };
        throw error;
      }
      
      const next: AuthState = {
        token: data.token,
        user: { ...data, token: undefined } as any,
        loading: false,
      };
      setState(next);
      await AsyncStorage.setItem("@auth", JSON.stringify(next));
      console.log("💾 Token salvo no AsyncStorage");
    } catch (error: any) {
      console.error("❌ Erro no AuthContext.signIn:", error);
      // Se o erro já tem response (erro da API), apenas re-throw
      // Se não tem, pode ser erro de token ausente, então já tratamos acima
      throw error;
    }
  };

  const signOut = async () => {
    setState({ token: null, user: null, loading: false });
    await AsyncStorage.removeItem("@auth");
  };

  return <AuthContext.Provider value={{ ...state, signIn, signOut }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
