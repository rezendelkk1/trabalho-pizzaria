// Importações
import * as fs from "fs";
import * as readlineSync from "readline-sync";
import { ESTOQUE_FILE, inicializarPastas } from "./BaseDir";

// Inicializa pastas
inicializarPastas();

// --- Interfaces ---
export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  categoria: string;
  precoGrande?: number;
  precoPequeno?: number;
  preco?: number;
}

// --- Funções Auxiliares ---
export function carregarProdutos(): Produto[] {
  if (!fs.existsSync(ESTOQUE_FILE)) return [];
  return fs.readFileSync(ESTOQUE_FILE, "utf-8")
    .split("\n")
    .filter(line => line.trim() !== "")
    .map(line => {
      const [id, nome, descricao, categoria, precoGrande, precoPequeno, preco] = line.split("|");
      return {
        id: Number(id),
        nome,
        descricao,
        categoria,
        precoGrande: precoGrande ? Number(precoGrande) : undefined,
        precoPequeno: precoPequeno ? Number(precoPequeno) : undefined,
        preco: preco ? Number(preco) : undefined,
      };
    });
}

export function salvarProdutos(produtos: Produto[]) {
  const data = produtos.map(p =>
    [p.id, p.nome, p.descricao, p.categoria, p.precoGrande ?? "", p.precoPequeno ?? "", p.preco ?? ""].join("|")
  ).join("\n");
  fs.writeFileSync(ESTOQUE_FILE, data, "utf-8");
}

// --- Funções de Ação ---
function cadastrarProduto(produtos: Produto[]) {
  const id = readlineSync.questionInt("ID do produto: ");
  if (produtos.some(p => p.id === id)) {
    console.log("Produto já cadastrado!");
    return;
  }

  const nome = readlineSync.question("Nome: ");
  const descricao = readlineSync.question("Descrição: ");
  const categoria = readlineSync.question("Categoria: ");

  let preco: number | undefined;
  let precoGrande: number | undefined;
  let precoPequeno: number | undefined;

  if (categoria.toLowerCase().includes("pizza")) {
    precoGrande = readlineSync.questionFloat("Preço Grande: ");
    precoPequeno = readlineSync.questionFloat("Preço Pequeno: ");
  } else {
    preco = readlineSync.questionFloat("Preço: ");
  }

  produtos.push({ id, nome, descricao, categoria, preco, precoGrande, precoPequeno });
  salvarProdutos(produtos);
  console.log("Produto cadastrado com sucesso!");
}

function consultarProdutos(produtos: Produto[]) {
  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
    return;
  }
  produtos.forEach(p => {
    console.log(`ID: ${p.id} | Nome: ${p.nome} | Categoria: ${p.categoria}`);
    if (p.precoGrande && p.precoPequeno) console.log(`Preço G: R$${p.precoGrande} | P: R$${p.precoPequeno}`);
    else if (p.preco) console.log(`Preço: R$${p.preco}`);
    console.log("----------------------");
  });
}

function editarProduto(produtos: Produto[]) {
  const id = readlineSync.questionInt("ID do produto a editar: ");
  const index = produtos.findIndex(p => p.id === id);
  if (index === -1) {
    console.log("Produto não encontrado!");
    return;
  }

  let produto = produtos[index];

  if (readlineSync.question("Alterar nome? (S/N) ").toUpperCase() === "S") produto.nome = readlineSync.question("Novo nome: ");
  if (readlineSync.question("Alterar descrição? (S/N) ").toUpperCase() === "S") produto.descricao = readlineSync.question("Nova descrição: ");
  if (readlineSync.question("Alterar categoria? (S/N) ").toUpperCase() === "S") produto.categoria = readlineSync.question("Nova categoria: ");

  if (produto.categoria.toLowerCase().includes("pizza")) {
    if (readlineSync.question("Alterar preço grande? (S/N) ").toUpperCase() === "S") produto.precoGrande = readlineSync.questionFloat("Novo preço grande: ");
    if (readlineSync.question("Alterar preço pequeno? (S/N) ").toUpperCase() === "S") produto.precoPequeno = readlineSync.questionFloat("Novo preço pequeno: ");
  } else {
    if (readlineSync.question("Alterar preço? (S/N) ").toUpperCase() === "S") produto.preco = readlineSync.questionFloat("Novo preço: ");
  }

  produtos[index] = produto;
  salvarProdutos(produtos);
  console.log("Produto atualizado com sucesso!");
}

function excluirProduto(produtos: Produto[]) {
  const id = readlineSync.questionInt("ID do produto a excluir: ");
  const novosProdutos = produtos.filter(p => p.id !== id);
  salvarProdutos(novosProdutos);
  console.log("Produto excluído com sucesso!");
}

// --- Menu Principal ---
export function menuCatalogo(): void {
  console.clear();
  console.log("=== MENU DE CATÁLOGO ===");
  console.log("1 - Cadastrar Produto");
  console.log("2 - Consultar Produtos");
  console.log("3 - Editar Produto");
  console.log("4 - Excluir Produto");
  console.log("0 - Voltar");

  const escolha = readlineSync.questionInt("Escolha a opção: ");
  const produtos = carregarProdutos();

  switch (escolha) {
    case 1: cadastrarProduto(produtos); break;
    case 2: consultarProdutos(produtos); break;
    case 3: editarProduto(produtos); break;
    case 4: excluirProduto(produtos); break;
    case 0: return;
    default: console.log("Opção inválida!");
  }

  readlineSync.question("\nPressione ENTER para voltar ao menu principal...");
}
