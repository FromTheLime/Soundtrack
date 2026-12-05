import { Routes } from '@angular/router';
import { Login } from './login/login';
import { SelecionaEstadoEmocional } from './seleciona-estado-emocional/seleciona-estado-emocional';
import { RecomendaMusicas } from './recomenda-musicas/recomenda-musicas';
import { Favoritas } from './favoritas/favoritas';
import { logadoGuard } from './logado-guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'sentimentos', component: SelecionaEstadoEmocional, canActivate: [logadoGuard] },
  { path: 'recomendacoes/:id', component: RecomendaMusicas, canActivate: [logadoGuard] },
  { path: 'favoritos', component: Favoritas, canActivate: [logadoGuard] },
  { path: '**', redirectTo: '' },
];
