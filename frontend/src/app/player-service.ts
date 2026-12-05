import { Injectable, signal } from '@angular/core';
import { Musica } from './musica';

// Toca as prévias como uma playlist: ao acabar uma música, começa a próxima.
@Injectable({ providedIn: 'root' })
export class PlayerService {
  private audio = new Audio();
  private fila: Musica[] = [];
  private tocadas = new Set<string>();

  /** id da música que está tocando (ou null). */
  readonly tocando = signal<string | null>(null);
  readonly aleatorio = signal(false);

  constructor() {
    this.audio.addEventListener('ended', () => this.proxima());
    this.audio.addEventListener('error', () => this.proxima()); // prévia quebrada: pula
  }

  /** Clicar na música: toca (e segue a fila a partir dela) ou para, se já estiver tocando. */
  alternar(fila: Musica[], musica: Musica): void {
    if (this.tocando() === musica.id) {
      this.parar();
      return;
    }
    this.fila = fila;
    this.tocadas.clear();
    this.iniciar(musica);
  }

  tocarTudo(fila: Musica[]): void {
    if (!fila.length) return;
    const primeira = this.aleatorio() ? fila[Math.floor(Math.random() * fila.length)] : fila[0];
    this.fila = fila;
    this.tocadas.clear();
    this.iniciar(primeira);
  }

  alternarAleatorio(): void {
    this.aleatorio.update((v) => !v);
  }

  parar(): void {
    this.audio.pause();
    this.tocando.set(null);
  }

  private proxima(): void {
    const atual = this.tocando();
    if (!atual) return;

    let proxima: Musica | undefined;
    if (this.aleatorio()) {
      const restantes = this.fila.filter((m) => !this.tocadas.has(m.id));
      proxima = restantes[Math.floor(Math.random() * restantes.length)];
    } else {
      const i = this.fila.findIndex((m) => m.id === atual);
      proxima = this.fila[i + 1];
    }

    if (proxima) this.iniciar(proxima);
    else this.parar();
  }

  private iniciar(musica: Musica): void {
    this.tocadas.add(musica.id);
    this.tocando.set(musica.id);
    this.audio.src = musica.previewUrl;
    this.audio.play().catch(() => {
      /* o navegador bloqueou ou a prévia falhou: o evento de erro cuida de pular */
    });
  }
}
