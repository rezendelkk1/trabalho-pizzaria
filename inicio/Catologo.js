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
exports.carregarProdutos = carregarProdutos;
exports.salvarProdutos = salvarProdutos;
exports.menuCatalogo = menuCatalogo;
// Importa o módulo 'fs' para manipulação de arquivos do sistema.
const fs = __importStar(require("fs"));
// Importa o módulo 'readline-sync' para ler entradas do usuário de forma síncrona, bloqueando a execução do programa até que uma resposta seja fornecida.
const readlineSync = __importStar(require("readline-sync"));
// Importa as constantes e funções 'ESTOQUE_FILE' e 'inicializarPastas' do arquivo './BaseDir'.
const BaseDir_1 = require("./BaseDir");
// Chama a função 'inicializarPastas' para garantir que a estrutura de diretórios necessária para salvar os dados exista.
(0, BaseDir_1.inicializarPastas)();
// ---
// ## Carregar e Salvar Produtos
// ---
// Função para carregar os produtos do arquivo de estoque.
function carregarProdutos() {
    // Verifica se o arquivo de estoque existe. Se não, retorna um array vazio.
    if (!fs.existsSync(BaseDir_1.ESTOQUE_FILE))
        return [];
    // Lê o conteúdo do arquivo de estoque de forma síncrona.
    const data = fs.readFileSync(BaseDir_1.ESTOQUE_FILE, "utf-8");
    // Divide o conteúdo do arquivo em linhas, filtra as linhas em branco e mapeia cada linha para um objeto 'Produto'.
    return data.split("\n")
        // Filtra as linhas vazias ou com apenas espaços em branco para evitar erros de parse.
        .filter(line => line.trim() !== "")
        // Mapeia cada linha para um objeto 'Produto', convertendo as strings para os tipos corretos.
        .map(line => {
        // Desestrutura a linha em um array de strings.
        const [id, nome, descricao, categoria, precoGrande, precoPequeno, preco] = line.split("|");
        return {
            // Converte o 'id' para um número.
            id: Number(id),
            // Atribui o 'nome'.
            nome,
            // Atribui a 'descricao'.
            descricao,
            // Atribui a 'categoria'.
            categoria,
            // Converte 'precoGrande' para número, se existir, senão 'undefined'.
            precoGrande: precoGrande ? Number(precoGrande) : undefined,
            // Converte 'precoPequeno' para número, se existir, senão 'undefined'.
            precoPequeno: precoPequeno ? Number(precoPequeno) : undefined,
            // Converte 'preco' para número, se existir, senão 'undefined'.
            preco: preco ? Number(preco) : undefined
        };
    });
}
// Função para salvar a lista de produtos no arquivo de estoque.
function salvarProdutos(produtos) {
    // Mapeia o array de objetos 'Produto' para um array de strings, onde cada string representa uma linha no arquivo.
    const data = produtos.map(p => {
        var _a, _b, _c;
        return [
            // Pega o 'id'.
            p.id,
            // Pega o 'nome'.
            p.nome,
            // Pega a 'descricao'.
            p.descricao,
            // Pega a 'categoria'.
            p.categoria,
            // Usa o operador 'nullish coalescing' (??) para garantir que 'precoGrande' seja uma string vazia se for 'null' ou 'undefined'.
            (_a = p.precoGrande) !== null && _a !== void 0 ? _a : "",
            // Usa o operador 'nullish coalescing' (??) para garantir que 'precoPequeno' seja uma string vazia se for 'null' ou 'undefined'.
            (_b = p.precoPequeno) !== null && _b !== void 0 ? _b : "",
            // Usa o operador 'nullish coalescing' (??) para garantir que 'preco' seja uma string vazia se for 'null' ou 'undefined'.
            (_c = p.preco) !== null && _c !== void 0 ? _c : ""
            // Une os elementos do array com o caractere '|' para formar uma única linha.
        ].join("|");
    })
        // Une as linhas com o caractere '\n' para formar o conteúdo completo do arquivo.
        .join("\n");
    // Escreve os dados no arquivo de estoque de forma síncrona.
    fs.writeFileSync(BaseDir_1.ESTOQUE_FILE, data, "utf-8");
}
// ---
// ## Menu e Funcionalidades
// ---
// Função principal que exibe o menu de catálogo e gerencia as opções do usuário.
function menuCatalogo() {
    // Limpa o console para uma melhor visualização.
    console.clear();
    // Exibe o título do menu.
    console.log("=== MENU DE CATALOGO ===");
    // Exibe as opções disponíveis.
    console.log("1 - Cadastrar Produto");
    console.log("2 - Consultar Produtos");
    console.log("3 - Editar Produto");
    console.log("4 - Excluir Produto");
    console.log("0 - Voltar");
    // Pede ao usuário para escolher uma opção e converte a entrada para um número inteiro.
    const escolha = readlineSync.questionInt("Escolha a opcao: ");
    // Carrega a lista de produtos do arquivo para trabalhar com os dados.
    const produtos = carregarProdutos();
    // Inicia a lógica para cada opção do menu.
    // Opção 1: Cadastrar Produto.
    if (escolha === 1) {
        // Pede o ID do novo produto.
        const id = readlineSync.questionInt("ID do produto: ");
        // Verifica se já existe um produto com o ID fornecido.
        if (produtos.some(p => p.id === id))
            console.log("Produto ja cadastrado!");
        else {
            // Se o ID for único, pede as informações do novo produto.
            const nome = readlineSync.question("Nome: ");
            const descricao = readlineSync.question("Descricao: ");
            const categoria = readlineSync.question("Categoria: ");
            let preco;
            let precoGrande;
            let precoPequeno;
            // Se a categoria incluir a palavra "pizza", pede os dois precos.
            if (categoria.toLowerCase().includes("pizza")) {
                precoGrande = readlineSync.questionFloat("Preco Grande: ");
                precoPequeno = readlineSync.questionFloat("Preco Pequeno: ");
            }
            else {
                // Se nao for pizza, pede apenas um preco.
                preco = readlineSync.questionFloat("Preco: ");
            }
            // Adiciona o novo produto ao array.
            produtos.push({ id, nome, descricao, categoria, preco, precoGrande, precoPequeno });
            // Salva o array atualizado de produtos no arquivo.
            salvarProdutos(produtos);
            // Exibe uma mensagem de sucesso.
            console.log("Produto cadastrado com sucesso!");
        }
        // Opção 2: Consultar Produtos.
    }
    else if (escolha === 2) {
        // Verifica se a lista de produtos está vazia.
        if (produtos.length === 0)
            console.log("Nenhum produto cadastrado.");
        else {
            // Itera sobre cada produto e exibe seus detalhes.
            produtos.forEach(p => {
                console.log(`ID: ${p.id} | Nome: ${p.nome} | Categoria: ${p.categoria}`);
                // Verifica se o produto tem precos de tamanho grande e pequeno.
                if (p.precoGrande && p.precoPequeno)
                    console.log(`Preco G: R$${p.precoGrande} | P: R$${p.precoPequeno}`);
                // Se nao, verifica se tem um preco unico.
                else if (p.preco)
                    console.log(`Preco: R$${p.preco}`);
                console.log("----------------------");
            });
        }
        // Opção 3: Editar Produto.
    }
    else if (escolha === 3) {
        // Pede o ID do produto a ser editado.
        const id = readlineSync.questionInt("ID do produto a editar: ");
        // Encontra o indice do produto no array.
        const index = produtos.findIndex(p => p.id === id);
        // Se o indice for -1, o produto nao foi encontrado.
        if (index === -1)
            console.log("Produto nao encontrado!");
        else {
            // Pega o objeto do produto.
            let produto = produtos[index];
            // Pergunta se deseja alterar o nome e, se sim, pede o novo nome.
            if (readlineSync.question("Alterar nome? (S/N) ").toUpperCase() === "S")
                produto.nome = readlineSync.question("Novo nome: ");
            // Pergunta se deseja alterar a descricao e, se sim, pede a nova descricao.
            if (readlineSync.question("Alterar descricao? (S/N) ").toUpperCase() === "S")
                produto.descricao = readlineSync.question("Nova descricao: ");
            // Pergunta se deseja alterar a categoria e, se sim, pede a nova categoria.
            if (readlineSync.question("Alterar categoria? (S/N) ").toUpperCase() === "S")
                produto.categoria = readlineSync.question("Nova categoria: ");
            // Verifica se a categoria é "pizza" para alterar os precos de tamanho.
            if (produto.categoria.toLowerCase().includes("pizza")) {
                // Pergunta se deseja alterar o preco grande e, se sim, pede o novo preco.
                if (readlineSync.question("Alterar preco grande? (S/N) ").toUpperCase() === "S")
                    produto.precoGrande = readlineSync.questionFloat("Novo preco grande: ");
                // Pergunta se deseja alterar o preco pequeno e, se sim, pede o novo preco.
                if (readlineSync.question("Alterar preco pequeno? (S/N) ").toUpperCase() === "S")
                    produto.precoPequeno = readlineSync.questionFloat("Novo preco pequeno: ");
            }
            else {
                // Se nao for "pizza", pergunta se deseja alterar o preco unico e, se sim, pede o novo preco.
                if (readlineSync.question("Alterar preco? (S/N) ").toUpperCase() === "S")
                    produto.preco = readlineSync.questionFloat("Novo preco: ");
            }
            // Atualiza o objeto no array com as modificacoes.
            produtos[index] = produto;
            // Salva o array atualizado no arquivo.
            salvarProdutos(produtos);
            // Exibe uma mensagem de sucesso.
            console.log("Produto atualizado com sucesso!");
        }
        // Opção 4: Excluir Produto.
    }
    else if (escolha === 4) {
        // Pede o ID do produto a ser excluido.
        const id = readlineSync.questionInt("ID do produto a excluir: ");
        // Cria um novo array que contem todos os produtos exceto o que tem o ID fornecido.
        const novosProdutos = produtos.filter(p => p.id !== id);
        // Salva o novo array no arquivo.
        salvarProdutos(novosProdutos);
        // Exibe uma mensagem de sucesso.
        console.log("Produto excluido com sucesso!");
    }
    // Pede ao usuário para pressionar ENTER para continuar, permitindo que ele veja as mensagens antes de o menu ser limpo.
    readlineSync.question("\nPressione ENTER para voltar ao menu principal...");
}
