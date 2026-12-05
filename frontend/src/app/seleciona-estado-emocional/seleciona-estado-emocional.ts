import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadoEmocionalService } from '../estado-emocional-service';
import { MOOD_VISUAL } from '../mood-visual';
import { MOOD_ARTE, gradienteMood } from '../mood-arte';
import { Shell } from '../shell/shell';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-seleciona-estado-emocional',
  imports: [Shell, RouterLink, Icone],
  templateUrl: './seleciona-estado-emocional.html',
})
export class SelecionaEstadoEmocional {
  private service = inject(EstadoEmocionalService);

  readonly moods = this.service.listar();
  readonly visual = MOOD_VISUAL;
  readonly arte = MOOD_ARTE;
  readonly gradiente = gradienteMood;
}
