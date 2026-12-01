import { Routes } from '@angular/router';
import { SelecionaEstadoEmocional } from './seleciona-estado-emocional/seleciona-estado-emocional';
import { RecomendaMusicas } from './recomenda-musicas/recomenda-musicas';

export const routes: Routes = [
    {path: '', redirectTo: 'seleciona-estado-emocional', pathMatch: 'full'},
    {path: 'seleciona-estado-emocional', component: SelecionaEstadoEmocional},
    {path: 'recomendacoes/:id', component: RecomendaMusicas, pathMatch: 'full'},
];
