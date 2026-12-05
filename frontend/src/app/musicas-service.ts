import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Mood } from './mood';
import { Musica } from './musica';
import { SURPRESA, TermoAvancado } from './surpresa';

const ITUNES = 'https://itunes.apple.com';
const MAX_POR_ARTISTA = 2; // evita 5 músicas do mesmo artista na lista

type ItunesTrack = {
  trackId?: number;
  trackName: string;
  artistName: string;
  collectionName?: string;
  trackTimeMillis?: number;
  artworkUrl100?: string;
  previewUrl?: string;
};
type ItunesResposta = { results: ItunesTrack[] };

function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// ---- comparação de textos (sem acento, maiúscula ou pontuação) ----
const limpar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const junto = (s: string) => limpar(s).replace(/[^a-z0-9]/g, '');
const separado = (s: string) => ` ${limpar(s).replace(/[^a-z0-9]+/g, ' ').trim()} `;
const temPalavras = (texto: string, termo: string) => separado(texto).includes(separado(termo));

/**
 * O iTunes devolve músicas que só têm o termo no NOME ("Funk Carioca" de qualquer artista).
 * - Termo com artista/álbum definido (ex.: Surpresa): só aceita quem tem aquele artista/álbum.
 * - Termo comum: descarta a música se o termo aparece no título/álbum mas NÃO no artista.
 */
function relevante(m: Musica, t: TermoAvancado): boolean {
  if (t.artista || t.album) {
    return (!t.artista || temPalavras(m.artista, t.artista)) && (!t.album || temPalavras(m.album, t.album));
  }
  const casaArtista = junto(m.artista).includes(junto(t.busca));
  const casaTitulo = temPalavras(m.titulo, t.busca) || temPalavras(m.album, t.busca);
  return casaArtista || !casaTitulo;
}

function formatarDuracao(ms?: number): string {
  if (!ms) return '';
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function paraMusica(t: ItunesTrack): Musica | null {
  if (!t.trackId || !t.previewUrl) return null; // sem prévia não toca
  return {
    id: String(t.trackId),
    titulo: t.trackName,
    artista: t.artistName,
    album: t.collectionName ?? '',
    duracao: formatarDuracao(t.trackTimeMillis),
    capa: (t.artworkUrl100 ?? '').replace('100x100', '300x300'),
    previewUrl: t.previewUrl,
  };
}

@Injectable({ providedIn: 'root' })
export class MusicasService {
  private http = inject(HttpClient);

  async recomendar(mood: Mood, total = 30): Promise<Musica[]> {
    const surpresa = mood.id === 'surpresa';
    const fonte: TermoAvancado[] = surpresa ? SURPRESA : mood.busca.map((b) => ({ busca: b }));
    const termos = embaralhar(fonte).slice(0, surpresa ? 12 : 10);

    // busca bastante por termo, filtra o que não tem a ver e pega só algumas de cada
    const respostas = await Promise.all(
      termos.map(async (t) => (await this.buscar(t.busca, 25)).filter((m) => relevante(m, t))),
    );
    const candidatas = embaralhar(respostas.flatMap((r) => embaralhar(r).slice(0, 5)));

    const vistos = new Set<string>();
    const porArtista = new Map<string, number>();
    const lista: Musica[] = [];
    for (const m of candidatas) {
      const chave = `${m.titulo}|${m.artista}`.toLowerCase(); // mesma música em versões repetidas
      const artista = junto(m.artista);
      if (vistos.has(m.id) || vistos.has(chave)) continue;
      if ((porArtista.get(artista) ?? 0) >= MAX_POR_ARTISTA) continue;
      vistos.add(m.id);
      vistos.add(chave);
      porArtista.set(artista, (porArtista.get(artista) ?? 0) + 1);
      lista.push(m);
    }
    return lista.slice(0, total);
  }

  /** Busca as músicas a partir dos IDs guardados nos favoritos. */
  async porIds(ids: string[]): Promise<Musica[]> {
    if (!ids.length) return [];
    const params = new HttpParams().set('id', ids.join(',')).set('entity', 'song');
    try {
      const r = await firstValueFrom(this.http.get<ItunesResposta>(`${ITUNES}/lookup`, { params }));
      const mapa = new Map<string, Musica>();
      for (const t of r.results) {
        const m = paraMusica(t);
        if (m) mapa.set(m.id, m);
      }
      return ids.map((id) => mapa.get(id)).filter((m): m is Musica => !!m);
    } catch {
      return [];
    }
  }

  private async buscar(termo: string, limite: number): Promise<Musica[]> {
    const params = new HttpParams()
      .set('term', termo)
      .set('media', 'music')
      .set('entity', 'song')
      .set('limit', limite);
    try {
      const r = await firstValueFrom(this.http.get<ItunesResposta>(`${ITUNES}/search`, { params }));
      return r.results.map(paraMusica).filter((m): m is Musica => !!m);
    } catch {
      return [];
    }
  }
}
