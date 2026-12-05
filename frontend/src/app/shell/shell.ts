import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SessaoService } from '../sessao-service';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, Icone],
  templateUrl: './shell.html',
})
export class Shell {
  readonly sessao = inject(SessaoService);
  private router = inject(Router);

  /** true nas telas que ocupam a largura toda (recomendações). */
  readonly fullBleed = input(false);

  readonly inicial = computed(() => (this.sessao.usuario()?.nome ?? '?').charAt(0).toUpperCase());

  sair() {
    this.sessao.sair();
    this.router.navigateByUrl('/');
  }
}
