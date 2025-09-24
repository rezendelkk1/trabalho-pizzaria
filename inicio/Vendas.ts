// Importação de módulos
import * as readlineSync from "readline-sync";
import * as fs from "fs";
import * as path from "path";
import { Produto } from "./Catologo";
import { ROOT_DIR, CLIENTES_FILE, CATALOGO_FILE, VENDAS_DIR } from "./BaseDir";

// --- Configuração de pastas e arquivos ---
[ROOT_DIR, VENDAS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

[CLIENTES_FILE, CATALOGO_FILE].forEach(file => {
  if (!fs.existsSync(file)) fs.writeFileSync(file, "", "utf-8");
});

// --- Interfaces ---
interface Cliente {
  nome: string;
  cpf: string;
  email: string;
  endereco: string;
}

interface ItemPedido {
  produto: Produto;
  tamanho?: "G" | "P";
  quantidade: number;
}

// --- Funções de Clientes ---
function carregarClientes(): Cliente[] {
  if (!fs.existsSync(CLIENTES_FILE)) return [];
  return fs.readFileSync(CLIENTES_FILE, "utf-8")
    .split("\n")
    .filter(l => l.trim())
    .map(linha => {
      const [nome, cpf, email, endereco] = linha.split("|");
      return { nome, cpf, email, endereco };
    });
}

function salvarCliente(cliente: Cliente) {
  const linha = `${cliente.nome}|${cliente.cpf}|${cliente.email}|${cliente.endereco}\n`;
  fs.appendFileSync(CLIENTES_FILE, linha, "utf-8");
}

function obterCliente(): Cliente {
  const cpf = readlineSync.question("Digite o CPF do cliente: ");
  const clientes = carregarClientes();
  const existente = clientes.find(c => c.cpf === cpf);

  if (existente) {
    console.log(`Cliente encontrado: ${existente.nome}`);
    return existente;
  }

  console.log("Cliente não encontrado. Vamos cadastrar.");
  const novoCliente: Cliente = {
    nome: readlineSync.question("Nome: "),
    cpf,
    email: readlineSync.question("E-mail: "),
    endereco: readlineSync.question("Endereço: ")
  };
  salvarCliente(novoCliente);
  console.log("Cliente cadastrado com sucesso!");
  return novoCliente;
}

// --- Funções de Produtos ---
function carregarProdutos(): Produto[] {
  if (!fs.existsSync(CATALOGO_FILE)) return [];
  return fs.readFileSync(CATALOGO_FILE, "utf-8")
    .split("\n")
    .filter(l => l.trim())
    .map(linha => {
      const [id, nome, descricao, categoria, precoGrande, precoPequeno, preco] = linha.split("|");
      return {
        id: Number(id),
        nome,
        descricao,
        categoria,
        precoGrande: precoGrande ? Number(precoGrande) : undefined,
        precoPequeno: precoPequeno ? Number(precoPequeno) : undefined,
        preco: preco ? Number(preco) : undefined
      };
    });
}

function escolherProdutos(produtos: Produto[]): ItemPedido[] {
  const itens: ItemPedido[] = [];

  while (true) {
    console.log("\nProdutos disponíveis:");
    produtos.forEach(p => {
      if (p.precoGrande && p.precoPequeno) {
        console.log(`${p.id} - ${p.nome} | G: R$${p.precoGrande} | P: R$${p.precoPequeno}`);
      } else {
        console.log(`${p.id} - ${p.nome} - R$${p.preco}`);
      }
    });
    console.log("0 - Voltar");

    const id = readlineSync.questionInt("Digite o ID do produto: ");
    if (id === 0) break;

    const produto = produtos.find(p => p.id === id);
    if (!produto) { console.log("Produto inválido!"); continue; }

    let tamanho: "G" | "P" | undefined;
    if (produto.precoGrande && produto.precoPequeno) {
      tamanho = readlineSync.question("Escolha o tamanho (G/P): ").toUpperCase() as "G" | "P";
    }

    const quantidade = readlineSync.questionInt("Quantidade: ");
    if (quantidade <= 0) { console.log("Quantidade inválida!"); continue; }

    itens.push({ produto, tamanho, quantidade });
    console.log(`Adicionado: ${produto.nome} x${quantidade}${tamanho ? " " + tamanho : ""}`);
  }

  return itens;
}

// --- Função de cálculo de total ---
function calcularTotal(itens: ItemPedido[]): number {
  return itens.reduce((acc, item) => {
    let preco = 0;
    if (item.tamanho === "G") preco = item.produto.precoGrande || 0;
    else if (item.tamanho === "P") preco = item.produto.precoPequeno || 0;
    else preco = item.produto.preco || 0;

    return acc + preco * item.quantidade;
  }, 0);
}

// --- Função de extrato ---
function gerarExtrato(cliente: Cliente, itens: ItemPedido[], total: number) {
  const descontoInfo = obterDesconto(total);
  const formaPagamento = readlineSync.question("Forma de pagamento (Dinheiro/Cartao/Pix): ");
  const tipoPedido = obterTipoPedido();

  let conteudo = `=== PEDIDO ===
Cliente: ${cliente.nome}
CPF: ${cliente.cpf}
E-mail: ${cliente.email}
Endereço: ${cliente.endereco}

Itens:\n`;

  itens.forEach(i => {
    let precoItem = 0;
    if (i.tamanho === "G") precoItem = i.produto.precoGrande || 0;
    else if (i.tamanho === "P") precoItem = i.produto.precoPequeno || 0;
    else precoItem = i.produto.preco || 0;

    conteudo += `${i.produto.nome}${i.tamanho ? " " + i.tamanho : ""} x${i.quantidade} - R$${(precoItem * i.quantidade).toFixed(2)}\n`;
  });

  conteudo += `\nSubtotal: R$${total.toFixed(2)}
Desconto: ${descontoInfo.texto}
Total Final: R$${descontoInfo.total.toFixed(2)}
Pagamento: ${formaPagamento}
Tipo: ${tipoPedido}
==================\n`;

  const arquivo = path.join(VENDAS_DIR, `${cliente.cpf}_${Date.now()}.txt`);
  fs.writeFileSync(arquivo, conteudo);

  console.log("\nPedido finalizado com sucesso!\n");
  console.log(conteudo);
}

// --- Funções auxiliares ---
function obterDesconto(total: number) {
  const temDesconto = readlineSync.question("O pedido possui desconto? (S/N): ").toUpperCase();
  if (temDesconto !== "S") return { texto: "Nenhum", total };

  const tipo = readlineSync.question("Desconto em valor (R) ou porcentagem (P)? ").toUpperCase();
  if (tipo === "R") {
    const valor = readlineSync.questionFloat("Valor do desconto (R$): ");
    return { texto: `R$${valor.toFixed(2)}`, total: Math.max(0, total - valor) };
  } else if (tipo === "P") {
    const perc = readlineSync.questionFloat("Porcentagem de desconto (%): ");
    const valor = (total * perc) / 100;
    return { texto: `${perc}% (R$${valor.toFixed(2)})`, total: Math.max(0, total - valor) };
  } else {
    console.log("Tipo de desconto inválido.");
    return { texto: "Nenhum", total };
  }
}

function obterTipoPedido() {
  const tipo = readlineSync.question("Tipo de pedido (1-Consumo / 2-Entrega): ");
  return tipo === "1" ? "Consumo" : tipo === "2" ? "Entrega" : "Não informado";
}

// --- Menu de Vendas ---
export function menuVendas(): void {
  console.clear();
  console.log("===== SISTEMA DE VENDAS =====");

  const cliente = obterCliente();
  const produtos = carregarProdutos();

  if (!produtos.length) {
    console.log("Nenhum produto disponível.");
    readlineSync.question("\nPressione ENTER para voltar...");
    return;
  }

  const itensSelecionados: ItemPedido[] = [];
  let continuar = true;

  const categorias = ["Pizzas Salgadas", "Pizzas Doces", "Sobremesas", "Sucos", "Refrigerantes"];

  while (continuar) {
    console.log("\nEscolha uma categoria:");
    categorias.forEach((cat, i) => console.log(`${i + 1} - ${cat}`));
    console.log("0 - Finalizar pedido");

    const opc = readlineSync.questionInt("Opção: ");
    if (opc === 0) break;

    const categoria = categorias[opc - 1];
    if (!categoria) { console.log("Opção inválida!"); continue; }

    const produtosCategoria = produtos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
    if (!produtosCategoria.length) { console.log("Nenhum produto nessa categoria."); continue; }

    const itens = escolherProdutos(produtosCategoria);
    itensSelecionados.push(...itens);

    continuar = readlineSync.question("Deseja escolher outra categoria? (S/N) ").toUpperCase() === "S";
  }

  if (!itensSelecionados.length) {
    console.log("Nenhum produto selecionado.");
    readlineSync.question("\nPressione ENTER para voltar...");
    return;
  }

  const total = calcularTotal(itensSelecionados);
  gerarExtrato(cliente, itensSelecionados, total);
  readlineSync.question("\nPressione ENTER para voltar ao menu principal...");
}
