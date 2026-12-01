import { Injectable } from '@angular/core';
import { MOODS } from './moods';

@Injectable({ providedIn: 'root' })
export class EstadoEmocionalService {
    
    buscarPorId(id: string) {
        return MOODS.find(m => m.id === id);
    }

    listar() {
        return MOODS;
    }

}
