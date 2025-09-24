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
exports.CATALOGO_FILE = exports.VENDAS_DIR = exports.ESTOQUE_FILE = exports.INVENTARIO_DIR = exports.CLIENTES_FILE = exports.CADASTROS_DIR = exports.ROOT_DIR = void 0;
exports.inicializarPastas = inicializarPastas;
// Importa os modulos 'fs' para manipulacao do sistema de arquivos e 'path' para lidar com caminhos de forma segura.
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
// ---
// ## Definicao de Constantes de Caminho
// ---
// 'ROOT_DIR': Define o diretorio raiz do projeto, um nivel acima do diretorio atual ('..') e dentro de uma pasta chamada 'LojaVirtual'.
exports.ROOT_DIR = path.join(__dirname, "..", "LojaVirtual");
// 'CADASTROS_DIR': Define o diretorio para os cadastros, dentro do diretorio raiz.
exports.CADASTROS_DIR = path.join(exports.ROOT_DIR, "Cadastros");
// 'CLIENTES_FILE': Define o caminho completo do arquivo 'Clientes.txt' dentro do diretorio de cadastros.
exports.CLIENTES_FILE = path.join(exports.CADASTROS_DIR, "Clientes.txt");
// 'INVENTARIO_DIR': Define o diretorio para o inventario, tambem dentro do diretorio raiz.
exports.INVENTARIO_DIR = path.join(exports.ROOT_DIR, "Inventario");
// 'ESTOQUE_FILE': Define o caminho do arquivo 'estoque.txt' no diretorio de inventario.
exports.ESTOQUE_FILE = path.join(exports.INVENTARIO_DIR, "estoque.txt");
// 'VENDAS_DIR': Define o diretorio para os registros de vendas, dentro do diretorio raiz.
exports.VENDAS_DIR = path.join(exports.ROOT_DIR, "Vendas");
// 'CATALOGO_FILE': Define o caminho do arquivo 'Catalogo.txt' no diretorio de inventario.
exports.CATALOGO_FILE = path.join(exports.INVENTARIO_DIR, "Catalogo.txt");
// ---
// ## Funcao de Inicializacao
// ---
// Funcao que cria as pastas e os arquivos necessarios se eles nao existirem.
// A utilizacao desta funcao no inicio do programa garante que as operacoes subsequentes de leitura e escrita de arquivos nao falhem por falta de diretorios ou arquivos.
function inicializarPastas() {
    // Percorre uma lista de diretorios e os cria se nao existirem.
    // 'recursive: true' garante que todos os diretorios no caminho sejam criados.
    [exports.ROOT_DIR, exports.CADASTROS_DIR, exports.INVENTARIO_DIR, exports.VENDAS_DIR].forEach(dir => {
        if (!fs.existsSync(dir))
            fs.mkdirSync(dir, { recursive: true });
    });
    // Verifica se o arquivo de clientes existe. Se nao, o cria com conteudo vazio.
    if (!fs.existsSync(exports.CLIENTES_FILE))
        fs.writeFileSync(exports.CLIENTES_FILE, "", "utf-8");
    // Verifica se o arquivo de estoque existe. Se nao, o cria com conteudo vazio.
    if (!fs.existsSync(exports.ESTOQUE_FILE))
        fs.writeFileSync(exports.ESTOQUE_FILE, "", "utf-8");
}
