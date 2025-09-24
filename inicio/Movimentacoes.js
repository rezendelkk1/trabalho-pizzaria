"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuMovimentacoes = menuMovimentacoes;
// Importa o modulo 'fs' para interagir com o sistema de arquivos.
const fs = __importStar(require("fs"));
// Importa o modulo 'path' para lidar com caminhos de arquivos e diretorios.
const path = __importStar(require("path"));
// Importa o modulo 'readline-sync' para ler entradas do usuario de forma sincrona.
const readlineSync = __importStar(require("readline-sync"));
// Importa as constantes e a funcao 'inicializarPastas' do arquivo './BaseDir'.
const BaseDir_1 = require("./BaseDir");
// Chama a funcao 'inicializarPastas' para garantir que os diretorios necessarios existam antes de qualquer operacao.
(0, BaseDir_1.inicializarPastas)();
// ---
// ## Funcao para Ler Todas as Vendas
// ---
// Funcao que le todos os arquivos de venda do diretorio 'VENDAS_DIR' e retorna um array de objetos 'Venda'.
function lerVendas() {
    // Verifica se o diretorio de vendas existe. Se nao, retorna um array vazio.
    if (!fs.existsSync(BaseDir_1.VENDAS_DIR))
        return [];
    // Le todos os arquivos do diretorio e filtra aqueles que terminam com ".txt".
    const arquivos = fs.readdirSync(BaseDir_1.VENDAS_DIR).filter(f => f.endsWith(".txt"));
    const vendas = [];
    // Itera sobre cada arquivo de venda encontrado.
    arquivos.forEach(arquivo => {
        // Le o conteudo do arquivo de forma sincrona.
        const conteudo = fs.readFileSync(path.join(BaseDir_1.VENDAS_DIR, arquivo), "utf-8");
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
function calcularMovimentacao(vendas) {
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
        if (data.getFullYear() === ano)
            totalAno += v.total;
        // Se o ano e o mes da venda forem iguais aos atuais, adiciona o total ao 'totalMes'.
        if (data.getFullYear() === ano && data.getMonth() === mes)
            totalMes += v.total;
        // Se o ano, o mes e o dia da venda forem iguais aos atuais, adiciona o total ao 'totalDia'.
        if (data.getFullYear() === ano && data.getMonth() === mes && data.getDate() === dia)
            totalDia += v.total;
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
function menuMovimentacoes() {
    // Limpa o console para uma visualizacao limpa.
    console.clear();
    // Exibe o titulo do menu.
    console.log("===== MOVIMENTACAO DE VENDAS =====");
    // Chama a funcao 'lerVendas' para obter a lista de todas as vendas.
    const vendas = lerVendas();
    // Verifica se ha alguma venda registrada.
    if (vendas.length === 0) {
        console.log("Nenhuma venda registrada ainda.");
    }
    else {
        // Se houver vendas, chama a funcao para calcular e exibir a movimentacao.
        calcularMovimentacao(vendas);
    }
    // Pede ao usuario para pressionar ENTER para continuar, permitindo que ele veja os resultados antes de o menu ser limpo.
    readlineSync.question("\nPressione ENTER para voltar...");
}
