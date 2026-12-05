import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ListaMusicas } from '../lista-musicas/lista-musicas';
import { Musica } from '../musica';
import { MusicasService } from '../musicas-service';
import { SessaoService } from '../sessao-service';
import { Shell } from '../shell/shell';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-favoritas',
  imports: [Shell, ListaMusicas, RouterLink, Icone],
  templateUrl: './favoritas.html',
})
export class Favoritas {
  private sessao = inject(SessaoService);
  private musicasService = inject(MusicasService);

  private todas = signal<Musica[]>([]);
  readonly carregando = signal(true);

  // Carrega os dados uma vez; ao desfavoritar aqui, a música some da lista na hora.
  readonly musicas = computed(() => this.todas().filter((m) => this.sessao.favoritos().includes(m.id)));

  constructor() {
    this.sessao
      .aguardarFavoritos()
      .then(() => this.musicasService.porIds(this.sessao.favoritos()))
      .then((lista) => {
      this.todas.set(lista);
      this.carregando.set(false);
    });
  }
}
