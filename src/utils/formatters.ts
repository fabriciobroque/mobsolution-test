/**
 * Função para formatar nome do tema (substitui "+" por espaços e capitaliza)
 */
export const formatarNomeTema = (nome: string | undefined | null): string => {
  if (!nome || nome === "--") {
    return "--";
  }
  
  // Substituir "+" por espaços
  let formatado = nome.replace(/\+/g, " ");
  
  // Remover espaços extras no início e fim
  formatado = formatado.trim();
  
  // Capitalizar primeira letra de cada palavra
  formatado = formatado
    .split(" ")
    .map((palavra) => {
      if (palavra.length === 0) return palavra;
      return palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase();
    })
    .join(" ");
  
  return formatado;
};

/**
 * Verifica se um tema é "apagar esse tema" ou "apagar este tema"
 */
export const isTemaApagar = (nome: string | undefined | null): boolean => {
  if (!nome) return false;
  const nomeFormatado = formatarNomeTema(nome).toLowerCase();
  return nomeFormatado === "apagar esse tema" || nomeFormatado === "apagar este tema";
};

