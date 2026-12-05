import { Component, DestroyRef, inject, input } from '@angular/core';
import { Musica } from '../musica';
import { PlayerService } from '../player-service';
import { SessaoService } from '../sessao-service';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-lista-musicas',
  imports: [Icone],
  templateUrl: './lista-musicas.html',
})
export class ListaMusicas {
  readonly sessao = inject(SessaoService);
  readonly player = inject(PlayerService);
  readonly musicas = input.required<Musica[]>();

  constructor() {
    // ao sair da tela, a música para
    inject(DestroyRef).onDestroy(() => this.player.parar());
  }

  alternar(m: Musica) {
    this.player.alternar(this.musicas(), m);
  }
}
