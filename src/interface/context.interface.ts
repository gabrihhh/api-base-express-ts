export interface IContext {
  body?: any; // Pode ser qualquer coisa, dependendo do req.body
  query?: any; // Geralmente objeto com query params
  params?: any; // Parâmetros de rota
  url?: string; // URL da requisição
  method?: string; // Método HTTP (GET, POST, etc)
  headers?: any; // Cabeçalhos da requisição
}
