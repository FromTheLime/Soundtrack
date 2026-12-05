import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessaoService } from './sessao-service';

// Só deixa entrar nas telas internas se tiver usuário logado.
export const logadoGuard: CanActivateFn = () =>
  inject(SessaoService).usuario() ? true : inject(Router).parseUrl('/');
