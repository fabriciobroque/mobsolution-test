import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '@env';

export const api = axios.create({
    baseURL: API_BASE_URL || "https://utisoftsandbox.appws.com.br/",
    headers: {'Content-Type': 'application/json; charset=utf-8'},
    timeout: 15000,
});

// Função para decodificar UTF-8 universalmente
function decodeUTF8(str?: string) {
    if (!str) return str;
    try {
        return decodeURIComponent(str.replace(/\+/g, " "));
    } catch {
        return str.replace(/\+/g, " ");
    }
}

// Função para formatar dados antes de logar (remove "+" e melhora legibilidade)
const formatarDadosParaLog = (data: any): any => {
    if (!data) return data;
    
    if (typeof data === 'string') {
        // Substituir "+" por espaços em strings
        return data.replace(/\+/g, ' ');
    }
    
    if (Array.isArray(data)) {
        return data.map(item => formatarDadosParaLog(item));
    }
    
    if (typeof data === 'object') {
        const formatted: any = {};
        for (const key in data) {
            if (key === 'nome' || key === 'nomeHierarquia' || key.includes('tema') || key.includes('Tema')) {
                // Formatar nomes de temas
                if (typeof data[key] === 'string') {
                    formatted[key] = data[key].replace(/\+/g, ' ');
                } else if (data[key] && typeof data[key] === 'object' && data[key].nome) {
                    formatted[key] = {
                        ...data[key],
                        nome: data[key].nome.replace(/\+/g, ' ')
                    };
                } else {
                    formatted[key] = formatarDadosParaLog(data[key]);
                }
            } else {
                formatted[key] = formatarDadosParaLog(data[key]);
            }
        }
        return formatted;
    }
    
    return data;
};

// Interceptor para adicionar token de autenticação e logs de debug
api.interceptors.request.use(
    async (config) => {
        // Buscar token do AsyncStorage
        try {
            const authData = await AsyncStorage.getItem("@auth");
            if (authData) {
                const parsed = JSON.parse(authData);
                if (parsed.token) {
                    config.headers.Authorization = `Bearer ${parsed.token}`;
                }
            }
        } catch (error) {
            console.error("❌ Erro ao buscar token do AsyncStorage:", error);
        }

        const dadosFormatados = formatarDadosParaLog(config.data);
        console.log("📤 API Request:", {
            method: config.method?.toUpperCase(),
            endpoint: config.url,
            hasAuth: !!config.headers.Authorization,
            ...(dadosFormatados && { data: dadosFormatados }),
        });
        return config;
    },
    (error) => {
        console.error("❌ API Request Error:", error.message || error);
        return Promise.reject(error);
    }
);

// Função recursiva para decodificar todas as strings em objetos e arrays
function decodificarRecursivo(data: any): any {
    // Não processar se for array de caracteres (string convertida em array)
    if (Array.isArray(data) && data.length > 0 && typeof data[0] === "string" && data.length > 50) {
        // Provavelmente é uma string que foi convertida em array, tentar juntar
        const joined = data.join("");
        try {
            // Tentar fazer parse do JSON
            return JSON.parse(joined);
        } catch {
            // Se não for JSON, retornar como string
            return joined;
        }
    }
    
    if (typeof data === "string") {
        return decodeUTF8(data);
    }
    
    if (Array.isArray(data)) {
        return data.map(item => decodificarRecursivo(item));
    }
    
    if (typeof data === "object" && data !== null) {
        const decoded: any = {};
        for (const key in data) {
            decoded[key] = decodificarRecursivo(data[key]);
        }
        return decoded;
    }
    
    return data;
}

// Interceptor para decodificar automaticamente todas as strings nas respostas
api.interceptors.response.use(
    (response) => {
        // Detectar se a resposta é um array de caracteres (string convertida em array)
        if (Array.isArray(response.data) && response.data.length > 0) {
            // Verificar se parece ser um array de caracteres (chaves numéricas sequenciais)
            const keys = Object.keys(response.data);
            const isCharArray = keys.length > 50 && keys.every((key, idx) => key === String(idx));
            
            if (isCharArray) {
                // Juntar os caracteres de volta em uma string
                const joined = response.data.join("");
                try {
                    // Tentar fazer parse do JSON
                    response.data = JSON.parse(joined);
                } catch (e) {
                    console.error("❌ Erro ao fazer parse do array de caracteres:", e);
                    // Se não conseguir, manter como string
                    response.data = joined;
                }
            }
        }

        // Se a resposta é uma string, tentar fazer parse como JSON primeiro
        if (typeof response.data === 'string') {
            try {
                // Se começa com %, decodificar primeiro
                if (response.data.startsWith('%')) {
                    const decoded = decodeURIComponent(response.data);
                    response.data = JSON.parse(decoded);
                } else {
                    // Tentar fazer parse direto
                    response.data = JSON.parse(response.data);
                }
            } catch (e) {
                // Se não conseguir fazer parse, manter como string
                console.log("⚠️ Resposta não é JSON válido, mantendo como string");
            }
        }

        // Se response.data.data existe e é string codificada
                if (response.data && typeof response.data === 'object' && response.data.data && typeof response.data.data === 'string' && response.data.data.startsWith('%')) {
                    try {
                        const decoded = decodeURIComponent(response.data.data);
                        const parsedData = JSON.parse(decoded);
                        response.data = parsedData;
                    } catch (e) {
                        const message = e instanceof Error ? e.message : String(e);
                        console.error("❌ Erro ao decodificar response.data.data:", message);
                    }
                }

        // Decodificar strings automaticamente (recursivamente) - APÓS o parse
        response.data = decodificarRecursivo(response.data);

        const dadosFormatados = formatarDadosParaLog(response.data);
        console.log("📥 API Response:", {
            status: response.status,
            endpoint: response.config.url,
            ...(dadosFormatados && { data: dadosFormatados }),
        });

        return response;
    },
    (error) => {
        const dadosFormatados = formatarDadosParaLog(error.response?.data);
        console.error("❌ API Response Error:", {
            message: error.message,
            status: error.response?.status,
            endpoint: error.config?.url,
            ...(dadosFormatados && { data: dadosFormatados }),
        });
        return Promise.reject(error);
    }
);

export type ApiError = {
    message?: string;
    error?: string;
    [k: string]: any;
};