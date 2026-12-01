import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { EstadoEmocionalService } from '../estado-emocional-service';

@Component({
  imports: [],
  selector: 'app-seleciona-estado-emocional',
  styleUrl: './seleciona-estado-emocional.css',
  templateUrl: './seleciona-estado-emocional.html',
})
export class SelecionaEstadoEmocional {

  private service = inject(EstadoEmocionalService)
  moods = this.service.listar();

  private router = inject(Router);
  ToRecomendacoes(moodId: string) {
    this.router.navigate(['recomendacoes', moodId]);
  }
}
