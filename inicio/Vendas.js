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
exports.menuVendas = menuVendas;
// Importa modulos necessarios:
// 'readline-sync' para interacao com o usuario de forma sincrona.
const readlineSync = __importStar(require("readline-sync"));
// 'fs' para manipular arquivos e diretorios.
const fs = __importStar(require("fs"));
// 'path' para lidar com caminhos de arquivos de forma segura.
const path = __importStar(require("path"));
// Importa as constantes de caminho de arquivo e diretorio.
const BaseDir_1 = require("./BaseDir");
// ---
// ## Configuracao de Pastas e Interfaces
// ---
// Cria pastas e arquivos se eles nao existirem.
// Garante que a estrutura de diretorios para o sistema de vendas esteja pronta.
if (!fs.existsSync(BaseDir_1.ROOT_DIR))
    fs.mkdirSync(BaseDir_1.ROOT_DIR, { recursive: true });
if (!fs.existsSync(BaseDir_1.VENDAS_DIR))
    fs.mkdirSync(BaseDir_1.VENDAS_DIR, { recursive: true });
if (!fs.existsSync(BaseDir_1.CLIENTES_FILE))
    fs.writeFileSync(BaseDir_1.CLIENTES_FILE, "", "utf-8");
if (!fs.existsSync(BaseDir_1.CATALOGO_FILE))
    fs.writeFileSync(BaseDir_1.CATALOGO_FILE, "", "utf-8");
// ---
// ## Funcoes de Clientes
// ---
// Funcao para carregar todos os clientes do arquivo 'CLIENTES_FILE'.
function carregarClientes() {
    // Retorna um array vazio se o arquivo nao existir.
    if (!fs.existsSync(BaseDir_1.CLIENTES_FILE))
        return [];
    // Le o conteudo do arquivo, divide por linha, filtra as vazias e mapeia para objetos 'Cliente'.
    return fs.readFileSync(BaseDir_1.CLIENTES_FILE, "utf-8")
        .split("\n")
        .filter(l => l.trim() !== "")
        .map(linha => {
        const [nome, cpf, email, endereco] = linha.split("|");
        return { nome, cpf, email, endereco };
    });
}
// Funcao para salvar um novo cliente no arquivo 'CLIENTES_FILE'.
// Usa 'appendFileSync' para adicionar o cliente ao final do arquivo.
function salvarCliente(cliente) {
    fs.appendFileSync(BaseDir_1.CLIENTES_FILE, `${cliente.nome}|${cliente.cpf}|${cliente.email}|${cliente.endereco}\n`, "utf-8");
}
// Funcao para obter um cliente a partir do CPF.
// Se o cliente ja existir, o retorna. Se nao, solicita os dados para cadastra-lo.
function obterCliente() {
    const cpf = readlineSync.question("Digite o CPF do cliente: ");
    const clientes = carregarClientes();
    const clienteExistente = clientes.find(c => c.cpf === cpf);
    if (clienteExistente) {
        console.log(`Cliente encontrado: ${clienteExistente.nome}`);
        return clienteExistente;
    }
    else {
        console.log("Cliente nao encontrado. Vamos cadastrar.");
        const nome = readlineSync.question("Nome: ");
        const email = readlineSync.question("E-mail: ");
        const endereco = readlineSync.question("Endereco: ");
        const novoCliente = { nome, cpf, email, endereco };
        salvarCliente(novoCliente);
        console.log("Cliente cadastrado com sucesso!");
        return novoCliente;
    }
}
// ---
// ## Funcoes de Produtos e Pedidos
// ---
// Funcao para carregar todos os produtos do arquivo 'CATALOGO_FILE'.
function carregarProdutos() {
    // Retorna um array vazio se o arquivo nao existir.
    if (!fs.existsSync(BaseDir_1.CATALOGO_FILE))
        return [];
    // Le o conteudo, divide, filtra e mapeia para objetos 'Produto'.
    return fs.readFileSync(BaseDir_1.CATALOGO_FILE, "utf-8")
        .split("\n")
        .filter(l => l.trim() !== "")
        .map(linha => {
        const [id, nome, descricao, categoria, precoGrande, precoPequeno, preco] = linha.split("|");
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
// Funcao para permitir que o usuario escolha produtos de uma lista.
function escolherProdutos(produtos) {
    const itens = [];
    let total = 0;
    while (true) {
        console.log("\nProdutos disponiveis:");
        // Exibe a lista de produtos.
        produtos.forEach(p => {
            if (p.precoGrande && p.precoPequeno) {
                console.log(`${p.id} - ${p.nome} | G: R$${p.precoGrande} | P: R$${p.precoPequeno}`);
            }
            else {
                console.log(`${p.id} - ${p.nome} - R$${p.preco}`);
            }
        });
        console.log("0 - Voltar");
        const id = readlineSync.questionInt("Digite o ID do produto: ");
        if (id === 0)
            break;
        const produto = produtos.find(p => p.id === id);
        if (!produto) {
            console.log("Produto invalido!");
            continue;
        }
        // Adiciona o preco do produto ao total, considerando precos de tamanhos diferentes.
        if (produto.precoGrande && produto.precoPequeno) {
            const tamanho = readlineSync.question("Escolha o tamanho (G/P): ").toUpperCase();
            total += tamanho === "G" ? produto.precoGrande : produto.precoPequeno;
        }
        else {
            total += produto.preco || 0;
        }
        itens.push(produto);
        console.log(`Adicionado: ${produto.nome}`);
    }
    return { itens, total };
}
// Funcao para gerar e salvar o extrato do pedido.
function gerarExtrato(cliente, itens, total) {
    // Pergunta sobre a aplicacao de desconto.
    const temDesconto = readlineSync.question("O pedido possui desconto? (S/N): ").toUpperCase();
    let descontoInfo = "Nenhum";
    let descontoAplicado = 0;
    let totalFinal = total;
    if (temDesconto === "S") {
        const tipoDesconto = readlineSync.question("O desconto e em valor (R) ou porcentagem (P)? ").toUpperCase();
        if (tipoDesconto === "R") {
            const valorDesc = readlineSync.questionFloat("Digite o valor do desconto (R$): ");
            descontoAplicado = valorDesc;
            descontoInfo = `R$${valorDesc.toFixed(2)}`;
            totalFinal = Math.max(0, total - valorDesc);
        }
        else if (tipoDesconto === "P") {
            const percDesc = readlineSync.questionFloat("Digite a porcentagem de desconto (%): ");
            descontoAplicado = (total * percDesc) / 100;
            descontoInfo = `${percDesc}% (R$${descontoAplicado.toFixed(2)})`;
            totalFinal = Math.max(0, total - descontoAplicado);
        }
        else {
            console.log("Tipo de desconto invalido. Nenhum desconto aplicado.");
        }
    }
    // Pede a forma de pagamento e o tipo de pedido.
    const formaPagamento = readlineSync.question("Forma de pagamento (Dinheiro/Cartao/Pix): ");
    const tipoPedido = readlineSync.question("Tipo de pedido (1-Consumo / 2-Entrega): ");
    const tipoDescricao = tipoPedido === "1" ? "Consumo" : tipoPedido === "2" ? "Entrega" : "Nao informado";
    // Monta o conteudo do extrato.
    let conteudo = `=== PEDIDO ===
Cliente: ${cliente.nome}
CPF: ${cliente.cpf}
E-mail: ${cliente.email}
Endereco: ${cliente.endereco}

Itens:\n`;
    itens.forEach(i => {
        if (i.precoGrande && i.precoPequeno) {
            conteudo += `${i.nome} | G: R$${i.precoGrande} | P: R$${i.precoPequeno}\n`;
        }
        else {
            conteudo += `${i.nome} - R$${i.preco}\n`;
        }
    });
    conteudo += `\nSubtotal: R$${total.toFixed(2)}
Desconto: ${descontoInfo}
Total Final: R$${totalFinal.toFixed(2)}
Pagamento: ${formaPagamento}
Tipo: ${tipoDescricao}
==================\n`;
    // Salva o extrato em um arquivo unico no diretorio de vendas.
    const arquivo = path.join(BaseDir_1.VENDAS_DIR, `${cliente.cpf}_${Date.now()}.txt`);
    fs.writeFileSync(arquivo, conteudo);
    console.log("\nPedido finalizado com sucesso!\n");
    console.log(conteudo);
}
// ---
// ## Menu de Vendas
// ---
// Funcao principal que gerencia o fluxo de vendas.
function menuVendas() {
    console.clear();
    console.log("===== SISTEMA DE VENDAS =====");
    const cliente = obterCliente();
    const produtos = carregarProdutos();
    if (produtos.length === 0) {
        console.log("Nenhum produto disponivel.");
        readlineSync.question("\nPressione ENTER para voltar...");
        return;
    }
    const itensSelecionados = [];
    let total = 0;
    let continuar = true;
    // Loop principal para escolher produtos por categoria.
    while (continuar) {
        console.log("\nEscolha uma categoria:");
        console.log("1 - Pizzas Salgadas");
        console.log("2 - Pizzas Doces");
        console.log("3 - Sobremesas");
        console.log("4 - Sucos");
        console.log("5 - Refrigerantes");
        console.log("0 - Finalizar pedido");
        const opc = readlineSync.questionInt("Opcao: ");
        if (opc === 0)
            break;
        const categorias = ["Pizzas Salgadas", "Pizzas Doces", "Sobremesas", "Sucos", "Refrigerantes"];
        const categoriaEscolhida = categorias[opc - 1];
        if (!categoriaEscolhida) {
            console.log("Opcao invalida!");
            continue;
        }
        // Filtra os produtos pela categoria escolhida.
        const produtosCategoria = produtos.filter(p => p.categoria === categoriaEscolhida);
        if (produtosCategoria.length === 0) {
            console.log("Nenhum produto nessa categoria.");
            continue;
        }
        // Chama a funcao para escolher produtos dessa categoria.
        const { itens, total: totalCategoria } = escolherProdutos(produtosCategoria);
        itensSelecionados.push(...itens);
        total += totalCategoria;
        // Pergunta se o usuario deseja escolher outra categoria.
        const resp = readlineSync.question("Deseja escolher outra categoria? (S/N) ").toUpperCase();
        if (resp !== "S")
            continuar = false;
    }
    // Verifica se algum produto foi selecionado.
    if (itensSelecionados.length === 0) {
        console.log("Nenhum produto selecionado.");
        readlineSync.question("\nPressione ENTER para voltar...");
        return;
    }
    // Gera o extrato do pedido.
    gerarExtrato(cliente, itensSelecionados, total);
    readlineSync.question("\nPressione ENTER para voltar ao menu principal...");
}
