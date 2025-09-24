import * as fs from "fs";
import * as path from "path";

// ---
// ## Definicao de Constantes de Caminho
// ---

// Diretório raiz do projeto
export const ROOT_DIR = path.join(__dirname, "..", "LojaVirtual");

// Diretório de cadastros (Clientes)
export const CADASTROS_DIR = path.join(ROOT_DIR, "Cadastros");
export const CLIENTES_FILE = path.join(CADASTROS_DIR, "Clientes.txt");

// Diretório de inventário (Produtos + Vendas)
export const INVENTARIO_DIR = path.join(ROOT_DIR, "Inventario");

// Arquivos dentro de INVENTARIO_DIR
export const ESTOQUE_FILE = path.join(INVENTARIO_DIR, "Estoque.txt");
export const CATALOGO_FILE = path.join(INVENTARIO_DIR, "Catalogo.txt");

// Agora VENDAS_DIR também aponta para INVENTARIO
export const VENDAS_DIR = INVENTARIO_DIR;

// ---
// ## Funcao de Inicializacao
// ---
export function inicializarPastas() {
  // Cria diretórios necessários
  [ROOT_DIR, CADASTROS_DIR, INVENTARIO_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });

  // Cria arquivos se não existirem
  if (!fs.existsSync(CLIENTES_FILE)) fs.writeFileSync(CLIENTES_FILE, "", "utf-8");
  if (!fs.existsSync(ESTOQUE_FILE)) fs.writeFileSync(ESTOQUE_FILE, "", "utf-8");
  if (!fs.existsSync(CATALOGO_FILE)) fs.writeFileSync(CATALOGO_FILE, "", "utf-8");
}
