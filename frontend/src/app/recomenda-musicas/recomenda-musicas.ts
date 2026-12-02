import { Component } from '@angular/core';
import { EstadoEmocionalService } from '../estado-emocional-service';
import { MOODS } from '../moods';

@Component({
  imports: [],
  selector: 'app-recomenda-musicas',
  styleUrl: './recomenda-musicas.css',
  templateUrl: './recomenda-musicas.html',
})
export class RecomendaMusicas implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(MOODS);
  private service = inject(EstadoEmocionalService)

  emocaoAtual: string = '';
  musicas: any[] = [];

  ngOnInit() {
    // 1. Pega o 'feliz' da URL (/recomendacoes/feliz)
    const id = this.route.snapshot.paramMap.get('moodId');

    if (id == feliz) {
      
    }
  }
}