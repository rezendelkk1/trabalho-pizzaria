// Importa o módulo 'fs' para manipulação de arquivos no sistema.
import * as fs from "fs";
// Importa o módulo 'readline-sync' para ler entradas do usuário de forma síncrona.
import * as readlineSync from "readline-sync";
// Importa as constantes e a função 'inicializarPastas' do arquivo './BaseDir'.
import { CADASTROS_DIR, CLIENTES_FILE, inicializarPastas } from "./BaseDir";

// Define a interface 'Cliente' para tipar os objetos de cliente.
export interface Cliente {
  // 'nome': nome do cliente, do tipo 'string'.
  nome: string;
  // 'cpf': CPF do cliente, do tipo 'string', usado como identificador unico.
  cpf: string;
  // 'email': email do cliente, do tipo 'string'.
  email: string;
  // 'endereco': endereco do cliente, do tipo 'string'.
  endereco: string;
}

// Chama a funcao 'inicializarPastas' para garantir que a estrutura de diretorios necessaria exista.
inicializarPastas();

// ---
// ## Funcoes Auxiliares
// ---

// Funcao para carregar a lista de clientes do arquivo.
export function carregarClientes(): Cliente[] {
  // Verifica se o arquivo de clientes existe. Se nao, retorna um array vazio.
  if (!fs.existsSync(CLIENTES_FILE)) return [];
  // Le o conteudo do arquivo de forma sincrona.
  const data = fs.readFileSync(CLIENTES_FILE, "utf-8");
  // Divide o conteudo em linhas, filtra as linhas em branco e mapeia para um objeto 'Cliente'.
  return data.split("\n")
    .filter(line => line.trim() !== "")
    .map(line => {
      // Desestrutura a linha, dividida pelo '|', em variaveis.
      const [nome, cpf, email, endereco] = line.split("|");
      return { nome, cpf, email, endereco };
    });
}

// Funcao para salvar a lista de clientes no arquivo.
export function salvarClientes(clientes: Cliente[]) {
  // Mapeia o array de objetos 'Cliente' para um array de strings, unindo os dados com '|'.
  const data = clientes.map(c => `${c.nome}|${c.cpf}|${c.email}|${c.endereco}`).join("\n");
  // Escreve os dados no arquivo de clientes de forma sincrona.
  fs.writeFileSync(CLIENTES_FILE, data, "utf-8");
}

// ---
// ## Menu de Clientes
// ---

// Funcao principal que exibe o menu de clientes e gerencia as acoes do usuario.
export function menuClientes(): void {
  // Limpa o console para uma melhor visualizacao.
  console.clear();
  // Exibe o titulo e as opcoes do menu.
  console.log("===== MENU DE CLIENTES =====");
  console.log("1 - Cadastrar Cliente");
  console.log("2 - Consultar Cliente");
  console.log("3 - Editar Cliente");
  console.log("4 - Excluir Cliente");
  console.log("0 - Voltar");

  // Pede a opcao do usuario.
  const escolha = readlineSync.questionInt("Escolha a opcao: ");
  // Carrega a lista de clientes para a memoria.
  const clientes = carregarClientes();

  // Opcao 1: Cadastrar Cliente.
  if (escolha === 1) {
    // Pede o CPF do cliente.
    const cpf = readlineSync.question("CPF: ");
    // Verifica se ja existe um cliente com o mesmo CPF.
    if (clientes.some(c => c.cpf === cpf)) {
      console.log("Cliente ja cadastrado!");
    } else {
      // Se nao existir, pede as outras informacoes e cria o objeto.
      const nome = readlineSync.question("Nome: ");
      const email = readlineSync.question("E-mail: ");
      const endereco = readlineSync.question("Endereco: ");
      // Adiciona o novo cliente ao array.
      clientes.push({ nome, cpf, email, endereco });
      // Salva a lista de clientes atualizada.
      salvarClientes(clientes);
      console.log("Cliente cadastrado com sucesso!");
    }
  // Opcao 2: Consultar Cliente.
  } else if (escolha === 2) {
    // Pede o CPF do cliente a ser consultado.
    const cpf = readlineSync.question("Digite o CPF do cliente: ");
    // Procura o cliente no array pelo CPF.
    const cliente = clientes.find(c => c.cpf === cpf);
    // Se o cliente nao for encontrado, exibe uma mensagem.
    if (!cliente) console.log("Cliente nao encontrado!");
    // Se for encontrado, exibe os detalhes.
    else console.log(`Nome: ${cliente.nome}\nCPF: ${cliente.cpf}\nE-mail: ${cliente.email}\nEndereco: ${cliente.endereco}`);
  // Opcao 3: Editar Cliente.
  } else if (escolha === 3) {
    // Pede o CPF do cliente a ser editado.
    const cpf = readlineSync.question("CPF do cliente a editar: ");
    // Encontra o indice do cliente no array.
    const index = clientes.findIndex(c => c.cpf === cpf);
    // Se o indice for -1, o cliente nao foi encontrado.
    if (index === -1) console.log("Cliente nao encontrado!");
    else {
      // Pega o objeto do cliente para edicao.
      let cliente = clientes[index];
      // Pergunta e altera o nome, se o usuario quiser.
      if (readlineSync.question("Alterar nome? (S/N) ").toUpperCase() === "S") cliente.nome = readlineSync.question("Novo nome: ");
      // Pergunta e altera o email, se o usuario quiser.
      if (readlineSync.question("Alterar e-mail? (S/N) ").toUpperCase() === "S") cliente.email = readlineSync.question("Novo e-mail: ");
      // Pergunta e altera o endereco, se o usuario quiser.
      if (readlineSync.question("Alterar endereco? (S/N) ").toUpperCase() === "S") cliente.endereco = readlineSync.question("Novo endereco: ");
      // Atualiza o objeto no array.
      clientes[index] = cliente;
      // Salva o array atualizado.
      salvarClientes(clientes);
      console.log("Cliente atualizado com sucesso!");
    }
  // Opcao 4: Excluir Cliente.
  } else if (escolha === 4) {
    // Pede o CPF do cliente a ser excluido.
    const cpf = readlineSync.question("CPF do cliente a excluir: ");
    // Cria um novo array que nao contem o cliente a ser excluido.
    const novosClientes = clientes.filter(c => c.cpf !== cpf);
    // Salva o novo array no arquivo.
    salvarClientes(novosClientes);
    console.log("Cliente excluido com sucesso!");
  }
  // Pausa a execucao para que o usuario possa ler as mensagens.
  readlineSync.question("\nPressione ENTER para continuar...");
}