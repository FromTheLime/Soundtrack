// Parte visual de cada humor (vinda do design do Lovable).
// A chave é o id do humor em moods.ts.
// Em "imagem", cole a URL de cada arquivo src/assets/<humor>.asset.json do Lovable (campo "url").
export type MoodVisual = { tagline: string; legenda: string; imagem: string };

export const MOOD_VISUAL: Record<string, MoodVisual> = {
  feliz: { tagline: 'Pra cantar alto', legenda: 'O sol lá fora. A música aqui dentro.', imagem: '' },
  melancolico: { tagline: 'Chuva na janela', legenda: 'Tem dias que a gente só precisa sentir.', imagem: '' },
  revoltado: { tagline: 'Volume no máximo', legenda: 'Solta o que ficou preso.', imagem: '' },
  focado: { tagline: 'Só eu e a tarefa', legenda: 'Um mundo mais silencioso. Uma mente mais clara.', imagem: '' },
  energetico: { tagline: 'Bora mexer', legenda: 'Aumenta o ritmo. Deixa o corpo ir.', imagem: '' },
  nostalgico: { tagline: 'Lembra disso?', legenda: 'Um play e você está lá de novo.', imagem: '' },
  apaixonado: { tagline: 'Coração acelerado', legenda: 'Quando tudo parece uma canção de amor.', imagem: '' },
  desiludido: { tagline: 'Já foi melhor', legenda: 'Algumas músicas abraçam o que as palavras não alcançam.', imagem: '' },
  calmo: { tagline: 'Respira fundo', legenda: 'Sem pressa. Só você e esse momento.', imagem: '' },
  surpresa: { tagline: 'Escolhas da equipe', legenda: 'Fora do óbvio. Direto da nossa coleção.', imagem: '' },
};
