import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MOOD_VISUAL } from '../mood-visual';
import { gradienteMood } from '../mood-arte';
import { SessaoService } from '../sessao-service';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-login',
  imports: [FormsModule, Icone],
  templateUrl: './login.html',
})
export class Login {
  private sessao = inject(SessaoService);
  private router = inject(Router);

  readonly imagem = MOOD_VISUAL['calmo'].imagem;
  readonly fundo = gradienteMood('calmo');
  readonly modos = ['entrar', 'criar'] as const;

  modo = signal<'entrar' | 'criar'>('entrar');
  erro = signal('');
  carregando = signal(false);
  nome = '';
  email = '';
  senha = '';

  async enviar() {
    this.erro.set('');
    const email = this.email.trim();
    const nome = this.nome.trim();

    if (!email || !this.senha || (this.modo() === 'criar' && !nome)) {
      this.erro.set('Preencha todos os campos.');
      return;
    }

    this.carregando.set(true);
    try {
      if (this.modo() === 'criar') {
        await this.sessao.cadastrar(nome, email, this.senha);
      } else {
        await this.sessao.entrar(email, this.senha);
      }
      await this.router.navigateByUrl('/sentimentos');
    } catch (e) {
      const resposta = e as HttpErrorResponse;
      this.erro.set(resposta.error?.message ?? 'Não foi possível conectar ao servidor.');
    } finally {
      this.carregando.set(false);
    }
  }
}
