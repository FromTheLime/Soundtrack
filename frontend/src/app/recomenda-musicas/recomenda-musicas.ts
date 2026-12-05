import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EstadoEmocionalService } from '../estado-emocional-service';
import { ListaMusicas } from '../lista-musicas/lista-musicas';
import { Mood } from '../mood';
import { MOOD_VISUAL } from '../mood-visual';
import { gradienteMood } from '../mood-arte';
import { PlayerService } from '../player-service';
import { Musica } from '../musica';
import { MusicasService } from '../musicas-service';
import { Shell } from '../shell/shell';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-recomenda-musicas',
  imports: [Shell, ListaMusicas, RouterLink, Icone],
  templateUrl: './recomenda-musicas.html',
})
export class RecomendaMusicas {
  private route = inject(ActivatedRoute);
  private estado = inject(EstadoEmocionalService);
  private musicasService = inject(MusicasService);
  readonly player = inject(PlayerService);
  readonly gradiente = gradienteMood;

  readonly mood = signal<Mood | undefined>(undefined);
  readonly musicas = signal<Musica[]>([]);
  readonly carregando = signal(true);
  readonly visual = computed(() => MOOD_VISUAL[this.mood()?.id ?? '']);

  constructor() {
    this.route.paramMap.subscribe((p) => this.carregar(p.get('id') ?? ''));
    inject(DestroyRef).onDestroy(() => this.player.parar());
  }

  alternarTudo() {
    if (this.player.tocando()) this.player.parar();
    else this.player.tocarTudo(this.musicas());
  }

  private async carregar(id: string) {
    const mood = this.estado.buscarPorId(id);
    this.mood.set(mood);
    this.musicas.set([]);
    if (!mood) {
      this.carregando.set(false);
      return;
    }
    this.carregando.set(true);
    this.musicas.set(await this.musicasService.recomendar(mood));
    this.carregando.set(false);
  }
}
