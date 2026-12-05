// Escolhas da equipe para o humor "Surpresa".
// artista / album: só aceita resultados cujo artista / álbum tenha essa palavra
// (evita músicas de outras pessoas que só têm o mesmo nome na busca).
export type TermoAvancado = { busca: string; artista?: string; album?: string };

export const SURPRESA: TermoAvancado[] = [
  { busca: 'Cast of EPIC: The Musical', album: 'epic' },
  { busca: 'Jorge Rivera-Herrans', artista: 'rivera' },
  { busca: 'YUNG LIXO', artista: 'lixo' },
  { busca: 'yun li', artista: 'lixo' },
  { busca: 'validation deluxe', artista: 'lixo', album: 'validation' },
  { busca: 'Zé Vaqueiro', artista: 'ze vaqueiro' },
  { busca: 'Good Kid', artista: 'good kid' },
  { busca: 'Engenheiros do Hawaii', artista: 'engenheiros do hawaii' },
  { busca: 'Humberto Gessinger', artista: 'gessinger' },
  { busca: 'Gabriel o Pensador', artista: 'gabriel o pensador' },
  { busca: 'O Grilo', artista: 'o grilo' },
  { busca: 'pairot', artista: 'pairot' },
  { busca: 'Rodrigo Zin', artista: 'rodrigo zin' },
  { busca: 'Skillet', artista: 'skillet' },
  { busca: 'AJR', artista: 'ajr' },
  { busca: 'Måneskin', artista: 'maneskin' },
];
