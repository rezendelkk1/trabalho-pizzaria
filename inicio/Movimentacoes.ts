// Importa o modulo 'fs' para interagir com o sistema de arquivos.
import * as fs from "fs";
// Importa o modulo 'path' para lidar com caminhos de arquivos e diretorios.
import * as path from "path";
// Importa o modulo 'readline-sync' para ler entradas do usuario de forma sincrona.
import * as readlineSync from "readline-sync";
// Importa as constantes e a funcao 'inicializarPastas' do arquivo './BaseDir'.
import { VENDAS_DIR, inicializarPastas } from "./BaseDir";

// Chama a funcao 'inicializarPastas' para garantir que os diretorios necessarios existam antes de qualquer operacao.
inicializarPastas();

// Define a interface 'Venda' para tipar os objetos de venda, garantindo que tenham uma estrutura padronizada.
interface Venda {
  // 'total': O valor total da venda, do tipo 'number'.
  total: number;
  // 'data': A data e hora da venda, do tipo 'Date'.
  data: Date;
}

// ---
// ## Funcao para Ler Todas as Vendas
// ---

// Funcao que le todos os arquivos de venda do diretorio 'VENDAS_DIR' e retorna um array de objetos 'Venda'.
function lerVendas(): Venda[] {
  // Verifica se o diretorio de vendas existe. Se nao, retorna um array vazio.
  if (!fs.existsSync(VENDAS_DIR)) return [];

  // Le todos os arquivos do diretorio e filtra aqueles que terminam com ".txt".
  const arquivos = fs.readdirSync(VENDAS_DIR).filter(f => f.endsWith(".txt"));
  const vendas: Venda[] = [];

  // Itera sobre cada arquivo de venda encontrado.
  arquivos.forEach(arquivo => {
    // Le o conteudo do arquivo de forma sincrona.
    const conteudo = fs.readFileSync(path.join(VENDAS_DIR, arquivo), "utf-8");
    // Usa uma expressao regular para encontrar o valor total da venda no conteudo do arquivo.
    const totalMatch = conteudo.match(/Total: R\$(\d+(\.\d{1,2})?)/);

    // Se o valor total for encontrado, processa o arquivo.
    if (totalMatch) {
      // Extrai o timestamp (data em milissegundos) do nome do arquivo.
      const timestampMatch = arquivo.match(/_(\d+)\.txt$/);
      if (timestampMatch) {
        // Converte o timestamp extraido para um numero inteiro.
        const timestamp = parseInt(timestampMatch[1], 10);
        // Adiciona um novo objeto 'Venda' ao array 'vendas'.
        vendas.push({
          // Converte o valor total para um numero de ponto flutuante.
          total: parseFloat(totalMatch[1]),
          // Cria um objeto 'Date' a partir do timestamp.
          data: new Date(timestamp)
        });
      }
    }
  });

  // Retorna o array com todos os objetos de venda.
  return vendas;
}

// ---
// ## Funcao para Calcular Movimentacao
// ---

// Funcao que calcula e exibe a movimentacao de vendas do dia, mes e ano.
function calcularMovimentacao(vendas: Venda[]) {
  // Cria um objeto 'Date' com a data atual para comparacao.
  const hoje = new Date();
  const dia = hoje.getDate();
  const mes = hoje.getMonth();
  const ano = hoje.getFullYear();

  // Inicializa as variaveis para acumular os totais.
  let totalDia = 0;
  let totalMes = 0;
  let totalAno = 0;

  // Itera sobre cada venda no array.
  vendas.forEach(v => {
    const data = v.data;
    // Se o ano da venda for igual ao ano atual, adiciona o total ao 'totalAno'.
    if (data.getFullYear() === ano) totalAno += v.total;
    // Se o ano e o mes da venda forem iguais aos atuais, adiciona o total ao 'totalMes'.
    if (data.getFullYear() === ano && data.getMonth() === mes) totalMes += v.total;
    // Se o ano, o mes e o dia da venda forem iguais aos atuais, adiciona o total ao 'totalDia'.
    if (data.getFullYear() === ano && data.getMonth() === mes && data.getDate() === dia) totalDia += v.total;
  });

  // Exibe os resultados formatados no console.
  console.log("\n===== MOVIMENTACAO =====");
  // Usa 'toFixed(2)' para formatar o numero com duas casas decimais.
  console.log(`Dia: R$${totalDia.toFixed(2)}`);
  console.log(`Mes: R$${totalMes.toFixed(2)}`);
  console.log(`Ano: R$${totalAno.toFixed(2)}`);
}

// ---
// ## Menu de Movimentacoes
// ---

// Funcao principal que exibe o menu e executa a logica de movimentacoes.
export function menuMovimentacoes(): void {
  // Limpa o console para uma visualizacao limpa.
  console.clear();
  // Exibe o titulo do menu.
  console.log("===== MOVIMENTACAO DE VENDAS =====");

  // Chama a funcao 'lerVendas' para obter a lista de todas as vendas.
  const vendas = lerVendas();

  // Verifica se ha alguma venda registrada.
  if (vendas.length === 0) {
    console.log("Nenhuma venda registrada ainda.");
  } else {
    // Se houver vendas, chama a funcao para calcular e exibir a movimentacao.
    calcularMovimentacao(vendas);
  }

  // Pede ao usuario para pressionar ENTER para continuar, permitindo que ele veja os resultados antes de o menu ser limpo.
  readlineSync.question("\nPressione ENTER para voltar...");
}