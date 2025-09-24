// Importações
import * as fs from "fs";
import * as readlineSync from "readline-sync";
import { CADASTROS_DIR, CLIENTES_FILE, inicializarPastas } from "./BaseDir";

// Inicializa pastas
inicializarPastas();

// --- Interfaces ---
export interface Cliente {
  nome: string;
  cpf: string;
  email: string;
  endereco: string;
}

// --- Funções Auxiliares ---
export function carregarClientes(): Cliente[] {
  if (!fs.existsSync(CLIENTES_FILE)) return [];
  return fs.readFileSync(CLIENTES_FILE, "utf-8")
    .split("\n")
    .filter(line => line.trim() !== "")
    .map(line => {
      const [nome, cpf, email, endereco] = line.split("|");
      return { nome, cpf, email, endereco };
    });
}

export function salvarClientes(clientes: Cliente[]) {
  const data = clientes.map(c => `${c.nome}|${c.cpf}|${c.email}|${c.endereco}`).join("\n");
  fs.writeFileSync(CLIENTES_FILE, data, "utf-8");
}

// --- Funções de Ação ---
function cadastrarCliente(clientes: Cliente[]) {
  const cpf = readlineSync.question("CPF: ");
  if (clientes.some(c => c.cpf === cpf)) {
    console.log("Cliente já cadastrado!");
    return;
  }

  const nome = readlineSync.question("Nome: ");
  const email = readlineSync.question("E-mail: ");
  const endereco = readlineSync.question("Endereço: ");
  clientes.push({ nome, cpf, email, endereco });
  salvarClientes(clientes);
  console.log("Cliente cadastrado com sucesso!");
}

function consultarCliente(clientes: Cliente[]) {
  const cpf = readlineSync.question("Digite o CPF do cliente: ");
  const cliente = clientes.find(c => c.cpf === cpf);
  if (!cliente) console.log("Cliente não encontrado!");
  else console.log(`Nome: ${cliente.nome}\nCPF: ${cliente.cpf}\nE-mail: ${cliente.email}\nEndereço: ${cliente.endereco}`);
}

function editarCliente(clientes: Cliente[]) {
  const cpf = readlineSync.question("CPF do cliente a editar: ");
  const index = clientes.findIndex(c => c.cpf === cpf);
  if (index === -1) {
    console.log("Cliente não encontrado!");
    return;
  }

  let cliente = clientes[index];

  if (readlineSync.question("Alterar nome? (S/N) ").toUpperCase() === "S") 
    cliente.nome = readlineSync.question("Novo nome: ");
  if (readlineSync.question("Alterar e-mail? (S/N) ").toUpperCase() === "S") 
    cliente.email = readlineSync.question("Novo e-mail: ");
  if (readlineSync.question("Alterar endereço? (S/N) ").toUpperCase() === "S") 
    cliente.endereco = readlineSync.question("Novo endereço: ");

  clientes[index] = cliente;
  salvarClientes(clientes);
  console.log("Cliente atualizado com sucesso!");
}

function excluirCliente(clientes: Cliente[]) {
  const cpf = readlineSync.question("CPF do cliente a excluir: ");
  const novosClientes = clientes.filter(c => c.cpf !== cpf);
  salvarClientes(novosClientes);
  console.log("Cliente excluído com sucesso!");
}

// --- Menu Principal ---
export function menuClientes(): void {
  console.clear();
  console.log("===== MENU DE CLIENTES =====");
  console.log("1 - Cadastrar Cliente");
  console.log("2 - Consultar Cliente");
  console.log("3 - Editar Cliente");
  console.log("4 - Excluir Cliente");
  console.log("0 - Voltar");

  const escolha = readlineSync.questionInt("Escolha a opção: ");
  const clientes = carregarClientes();

  switch (escolha) {
    case 1: cadastrarCliente(clientes); break;
    case 2: consultarCliente(clientes); break;
    case 3: editarCliente(clientes); break;
    case 4: excluirCliente(clientes); break;
    case 0: return;
    default: console.log("Opção inválida!");
  }

  readlineSync.question("\nPressione ENTER para continuar...");
}
