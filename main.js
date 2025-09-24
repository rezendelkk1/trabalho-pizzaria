"use strict";
//Pedro Henrique Ferreira Silva Nascimento - RA: 2513145
//Emmanuel Blummer Nieton - RA: 2409398
//Mateus ramos medeiros - RA: 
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
// Importa o modulo 'readline-sync' para ler a entrada do usuario.
const readlineSync = __importStar(require("readline-sync"));
// Importa as funcoes de menu de outros arquivos para organizar o codigo.
const Cliente_1 = require("./inicio/Cliente");
const Catologo_1 = require("./inicio/Catologo");
const Vendas_1 = require("./inicio/Vendas");
const Movimentacoes_1 = require("./inicio/Movimentacoes");
// ---
// ## Menu Principal
// ---
// Funcao que exibe o menu inicial e gerencia a navegacao do usuario.
function inicio() {
    // Limpa o console para uma visualizacao limpa a cada exibicao do menu.
    console.clear();
    // Exibe o titulo e as opcoes do menu principal.
    console.log("========== MENU INICIAL ==========");
    console.log("\n 1- CLIENTES \n 2- CATALOGO \n 3- VENDAS \n 4- RELATORIOS \n 5- Sair");
    // Pede ao usuario para escolher uma opcao e converte a entrada para um numero inteiro.
    const escolha = readlineSync.questionInt("Escolha a sua opcao: ");
    // Mapeia os numeros das opcoes para as funcoes correspondentes.
    // Isso torna o codigo mais limpo e facil de manter do que usar uma serie de 'if/else if'.
    const opcoes = {
        // Opcao 1: Chama o menu de clientes.
        1: Cliente_1.menuClientes,
        // Opcao 2: Chama o menu de catalogo.
        2: Catologo_1.menuCatalogo,
        // Opcao 3: Chama o menu de vendas.
        3: Vendas_1.menuVendas,
        // Opcao 4: Chama o menu de relatorios (movimentacoes).
        4: Movimentacoes_1.menuMovimentacoes,
        // Opcao 5: Exibe uma mensagem de saida e encerra o processo do Node.js.
        5: () => { console.log("Saindo..."); process.exit(0); },
    };
    // Pega a funcao correspondente a escolha do usuario.
    const acao = opcoes[escolha];
    // Se a funcao existir (ou seja, se a opcao for valida), a executa.
    if (acao) {
        acao();
    }
    else {
        // Se a opcao nao for valida, exibe uma mensagem de erro.
        console.log("Opcao invalida!");
    }
    // Pede ao usuario para pressionar ENTER para continuar.
    // Isso pausa o programa e permite que o usuario veja a saida da funcao antes do menu ser exibido novamente.
    readlineSync.question("\nPressione ENTER para continuar...");
    // Chama a funcao 'inicio' recursivamente para voltar ao menu principal.
    inicio();
}
// Inicia o programa chamando a funcao 'inicio'.
inicio();
