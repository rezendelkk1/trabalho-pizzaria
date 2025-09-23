// Importa os modulos 'fs' para manipulacao do sistema de arquivos e 'path' para lidar com caminhos de forma segura.
import * as fs from "fs";
import * as path from "path";

// ---
// ## Definicao de Constantes de Caminho
// ---

// 'ROOT_DIR': Define o diretorio raiz do projeto, um nivel acima do diretorio atual ('..') e dentro de uma pasta chamada 'LojaVirtual'.
export const ROOT_DIR = path.join(__dirname, "..", "LojaVirtual");

// 'CADASTROS_DIR': Define o diretorio para os cadastros, dentro do diretorio raiz.
export const CADASTROS_DIR = path.join(ROOT_DIR, "Cadastros");

// 'CLIENTES_FILE': Define o caminho completo do arquivo 'Clientes.txt' dentro do diretorio de cadastros.
export const CLIENTES_FILE = path.join(CADASTROS_DIR, "Clientes.txt");

// 'INVENTARIO_DIR': Define o diretorio para o inventario, tambem dentro do diretorio raiz.
export const INVENTARIO_DIR = path.join(ROOT_DIR, "Inventario");

// 'ESTOQUE_FILE': Define o caminho do arquivo 'estoque.txt' no diretorio de inventario.
export const ESTOQUE_FILE = path.join(INVENTARIO_DIR, "estoque.txt");

// 'VENDAS_DIR': Define o diretorio para os registros de vendas, dentro do diretorio raiz.
export const VENDAS_DIR = path.join(ROOT_DIR, "Vendas");

// 'CATALOGO_FILE': Define o caminho do arquivo 'Catalogo.txt' no diretorio de inventario.
export const CATALOGO_FILE = path.join(INVENTARIO_DIR, "Catalogo.txt");

// ---
// ## Funcao de Inicializacao
// ---

// Funcao que cria as pastas e os arquivos necessarios se eles nao existirem.
// A utilizacao desta funcao no inicio do programa garante que as operacoes subsequentes de leitura e escrita de arquivos nao falhem por falta de diretorios ou arquivos.
export function inicializarPastas() {
  // Percorre uma lista de diretorios e os cria se nao existirem.
  // 'recursive: true' garante que todos os diretorios no caminho sejam criados.
  [ROOT_DIR, CADASTROS_DIR, INVENTARIO_DIR, VENDAS_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });

  // Verifica se o arquivo de clientes existe. Se nao, o cria com conteudo vazio.
  if (!fs.existsSync(CLIENTES_FILE)) fs.writeFileSync(CLIENTES_FILE, "", "utf-8");
  // Verifica se o arquivo de estoque existe. Se nao, o cria com conteudo vazio.
  if (!fs.existsSync(ESTOQUE_FILE)) fs.writeFileSync(ESTOQUE_FILE, "", "utf-8");
}