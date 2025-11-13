import { api } from "./client";

// ✅ Tipagem principal
export type DadosGerais = {
  id: number;
  qtdRespondidas: number;
  qtdAcertos: number;
  qtdErros: number;
  temaDominado?: { nome: string };
  temaMenosDominado?: { nome: string };
};

// ✅ Tipagem auxiliar para lista de temas
export type EstatisticaTema = {
  tema: {
    id: number;
    nome: string;
    icone?: {
      nomeArquivo: string;
    };
  };
  qtdRespondidas: number;
  qtdRespondidasGeral: number;
  qtdAcertos: number;
  qtdAcertosGeral: number;
  qtdTotaisQuestoes?: number;
};


export async function buscarEstatisticas(id = 8): Promise<DadosGerais> {
  const { data } = await api.post("/conexao/totalizadores/dadosgerais", { id });
  return data;
}


export async function listarTemas(filtro: string, idUsuario = 8): Promise<EstatisticaTema[]> {
  try {
    const { data } = await api.post("/conexao/totalizadores/secoesTemas", {
      ordenacao: filtro,
      idUsuario,
    });
    // A API retorna { data: { listaEstatisticasTemas: [...] } }
    return data?.listaEstatisticasTemas || data || [];
  } catch (error) {
    console.error("Erro ao listar temas:", error);
    return [];
  }
}
