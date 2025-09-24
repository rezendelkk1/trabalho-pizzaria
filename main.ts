//Pedro Henrique Ferreira Silva Nascimento - RA: 2513145
//Emmanuel Blummer Nieton - RA: 2409398
//Mateus ramos medeiros - RA: 2508960
//Vitor Rezende Ribeiro - RA: 2507074
//Vandelson - RA: 2524932

  // Importa o modulo 'readline-sync' para ler a entrada do usuario.
import * as readlineSync from "readline-sync";
// Importa as funcoes de menu de outros arquivos para organizar o codigo.
import { menuClientes } from "./inicio/Cliente";
import { menuCatalogo } from "./inicio/Catologo";
import { menuVendas } from "./inicio/Vendas";
import { menuRelatorio } from "./inicio/Movimentacoes";

// ---
// ## Menu Principal
// ---

// Funcao que exibe o menu inicial e gerencia a navegacao do usuario.
function inicio(): void {
  // Limpa o console para uma visualizacao limpa a cada exibicao do menu.
  console.clear();
  // Exibe o titulo e as opcoes do menu principal.
  console.log("========== MENU INICIAL ==========");
  console.log("\n 1- CLIENTES \n 2- CATALOGO \n 3- VENDAS \n 4- RELATORIOS \n 5- Sair");

  // Pede ao usuario para escolher uma opcao e converte a entrada para um numero inteiro.
  const escolha = readlineSync.questionInt("Escolha a sua opcao: ");

  // Mapeia os numeros das opcoes para as funcoes correspondentes.
  // Isso torna o codigo mais limpo e facil de manter do que usar uma serie de 'if/else if'.
  const opcoes: Record<number, () => void> = {
    // Opcao 1: Chama o menu de clientes.
    1: menuClientes,
    // Opcao 2: Chama o menu de catalogo.
    2: menuCatalogo,
    // Opcao 3: Chama o menu de vendas.
    3: menuVendas,
    // Opcao 4: Chama o menu de relatorios (movimentacoes).
    4: menuRelatorio,
    // Opcao 5: Exibe uma mensagem de saida e encerra o processo do Node.js.
    5: () => { console.log("Saindo..."); process.exit(0); },
  };

  // Pega a funcao correspondente a escolha do usuario.
  const acao = opcoes[escolha];
  // Se a funcao existir (ou seja, se a opcao for valida), a executa.
  if (acao) {
    acao();
  } else {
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