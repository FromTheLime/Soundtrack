// Ajuste a porta e os prefixos conforme os app.use(...) do seu servidor Express.
const BASE = 'http://localhost:3000';

export const API = {
  auth: `${BASE}/auth`,
  favorita: `${BASE}/favorita`,
};
