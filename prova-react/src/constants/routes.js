/**
 * Caminhos do app (PWA AgroManager) alinhados ao wireframe:
 * 1 Login | 2 Início | 3 Cadastro Animal | 4 Cadastro Lotes | 5 Vacinação |
 * 7 Notificações | 8 Chat | 10 Perfil | 11 Cadastro Produtor | 12 Cadastro Empresa
 * Buscar (consulta) mantém rota dedicada para integração com Flask/PostgreSQL.
 */
export const ROUTES = {
  HOME: "/inicio",
  LOGIN: "/login",
  CADASTRO_ANIMAL: "/cadastro-animal",
  CADASTRO_LOTES: "/cadastro-lotes",
  VACINACAO: "/vacinacao",
  CONSULTAR: "/consultar",
  NOTIFICACAO: "/notificacao",
  CHAT: "/chat",
  PERFIL: "/perfil",
  CADASTRO_PRODUTOR: "/cadastro-produtor",
  CADASTRO_EMPRESA: "/cadastro-empresa",
};
