// Relatorio.ts
import * as fs from "fs";
import * as path from "path";
import * as readlineSync from "readline-sync";
import { VENDAS_DIR, inicializarPastas } from "./BaseDir";

// Inicializa pastas e arquivos
inicializarPastas();

// --- Interface ---
interface Venda {
  total: number;
  data: Date;
}

// --- Função para ler vendas ---
function lerVendas(): Venda[] {
  if (!fs.existsSync(VENDAS_DIR)) return [];

  const arquivos = fs.readdirSync(VENDAS_DIR).filter(f => f.endsWith(".txt"));
  const vendas: Venda[] = [];

  arquivos.forEach(arquivo => {
    const conteudo = fs.readFileSync(path.join(VENDAS_DIR, arquivo), "utf-8");

    // Extrai o total usando regex
    const totalMatch = conteudo.match(/Total: R\$(\d+(\.\d{1,2})?)/);
    if (!totalMatch) return;

    // Extrai timestamp do nome do arquivo
    const timestampMatch = arquivo.match(/_(\d+)\.txt$/);
    if (!timestampMatch) return;

    vendas.push({
      total: parseFloat(totalMatch[1]),
      data: new Date(parseInt(timestampMatch[1], 10))
    });
  });

  return vendas;
}

// --- Função para calcular movimentação ---
function calcularMovimentacao(vendas: Venda[]) {
  const hoje = new Date();
  const dia = hoje.getDate();
  const mes = hoje.getMonth();
  const ano = hoje.getFullYear();

  let totalDia = 0, totalMes = 0, totalAno = 0;

  vendas.forEach(venda => {
    const data = venda.data;

    if (data.getFullYear() === ano) totalAno += venda.total;
    if (data.getFullYear() === ano && data.getMonth() === mes) totalMes += venda.total;
    if (data.getFullYear() === ano && data.getMonth() === mes && data.getDate() === dia) totalDia += venda.total;
  });

  console.log("\n===== RELATÓRIO DE VENDAS =====");
  console.log(`Total do dia: R$${totalDia.toFixed(2)}`);
  console.log(`Total do mês: R$${totalMes.toFixed(2)}`);
  console.log(`Total do ano: R$${totalAno.toFixed(2)}`);
}

// --- Menu de Relatório exportável ---
export function menuRelatorio(): void {
  console.clear();
  console.log("===== RELATÓRIO DE VENDAS =====");

  const vendas = lerVendas();

  if (vendas.length === 0) {
    console.log("Nenhuma venda registrada.");
  } else {
    calcularMovimentacao(vendas);
  }

  readlineSync.question("\nPressione ENTER para voltar ao menu principal...");
}
