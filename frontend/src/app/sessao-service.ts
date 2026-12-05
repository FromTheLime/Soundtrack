import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API } from './api';

export type Usuario = { id: number; nome: string; email: string };

// Usuário logado + favoritos, conversando com o backend.
@Injectable({ providedIn: 'root' })
export class SessaoService {
  private http = inject(HttpClient);

  readonly usuario = signal<Usuario | null>(this.lerUsuario());
  /** IDs (trackId do iTunes) das músicas favoritadas pelo usuário logado. */
  readonly favoritos = signal<string[]>([]);

  private carga: Promise<void> = Promise.resolve();

  constructor() {
    if (this.usuario()) this.carga = this.carregarFavoritos();
  }

  async entrar(email: string, senha: string): Promise<void> {
    const u = await firstValueFrom(this.http.post<Usuario>(`${API.auth}/login`, { email, senha }));
    this.usuario.set(u);
    localStorage.setItem('st-user', JSON.stringify(u));
    this.carga = this.carregarFavoritos();
    await this.carga;
  }

  async cadastrar(nome: string, email: string, senha: string): Promise<void> {
    await firstValueFrom(this.http.post(`${API.auth}/cadastro`, { nome, email, senha }));
    await this.entrar(email, senha);
  }

  sair(): void {
    this.usuario.set(null);
    this.favoritos.set([]);
    this.carga = Promise.resolve();
    localStorage.removeItem('st-user');
  }

  /** Espera os favoritos terminarem de carregar (útil ao recarregar a página). */
  aguardarFavoritos(): Promise<void> {
    return this.carga;
  }

  ehFavorito(id: string): boolean {
    return this.favoritos().includes(id);
  }

  async alternarFavorito(id: string): Promise<void> {
    const u = this.usuario();
    if (!u) return;

    const antes = this.favoritos();
    const jaEra = antes.includes(id);
    // atualiza a tela na hora e desfaz se o servidor falhar
    this.favoritos.set(jaEra ? antes.filter((x) => x !== id) : [...antes, id]);

    try {
      if (jaEra) {
        await firstValueFrom(this.http.delete(`${API.favorita}/remove/${u.id}/${id}`));
      } else {
        await firstValueFrom(this.http.post(`${API.favorita}/add`, { usuarioId: u.id, musicaId: Number(id) }));
      }
    } catch {
      this.favoritos.set(antes);
    }
  }

  private async carregarFavoritos(): Promise<void> {
    const u = this.usuario();
    if (!u) return;
    try {
      const ids = await firstValueFrom(this.http.get<number[]>(`${API.favorita}/find/${u.id}`));
      this.favoritos.set(ids.map(String));
    } catch {
      this.favoritos.set([]);
    }
  }

  private lerUsuario(): Usuario | null {
    try {
      const u = JSON.parse(localStorage.getItem('st-user') ?? 'null');
      return u && typeof u.id === 'number' ? (u as Usuario) : null;
    } catch {
      return null;
    }
  }
}
