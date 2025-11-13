import { api } from './client';

export type LoginPayload = { 
  email: string; 
  password: string 
};

export type LoginSuccess = {
  id: number;
  nome: string;
  email: string;
  token: string;
  tipoUsuario?: { id: number; codigo: number; nome: string; descricao: string };
    
 };

 export async function acessar({ email, password}: LoginPayload): Promise<LoginSuccess> {
    const { data } = await api.post<LoginSuccess>("/conexao/perfil/acessar", {
      login: email,
      senha: password,
      tokenAcesso: "b10583a254678158a93da0",
    });
    return data;
 }

 export async function solicitarRecuperacao(email: string) {
  const { data } = await api.post("/conexao/perfil/smsRecuperar", { email });
  return data; 
}

export async function validarCodigo(email: string, tokenRecuperarSenha: string) {
  const { data } = await api.post("/conexao/perfil/smsValidar", {
    email,
    tokenRecuperarSenha,
  });
  return data;
}

export async function redefinirSenha(email: string, tokenRecuperarSenha: string, novaSenha: string) {
  const { data } = await api.post("/conexao/perfil/modificarSenha", {
    email,
    tokenRecuperarSenha,
    novaSenha,
  });
  return data;
}
