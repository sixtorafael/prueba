import { Injectable } from '@angular/core';
import { Receta } from './receta.model';

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  private recetas: Receta[] = [];
  private nextId = 1;

  constructor() {
    // Opcional: recetas iniciales de ejemplo
    this.agregarReceta({
      nombre: 'Ensalada César',
      ingredientes: 'Lechuga, pollo, queso, crutones',
      fecha: new Date(),
      preparacion: 'Mezclar todo y servir',
      favorita: false
    });
  }

  getRecetas(): Receta[] {
    return this.recetas;
  }

  getRecetaById(id: number): Receta | undefined {
    return this.recetas.find(r => r.id === id);
  }

  agregarReceta(receta: Omit<Receta, 'id'>) {
    this.recetas.push({ ...receta, id: this.nextId++ });
  }

  editarReceta(id: number, recetaActualizada: Omit<Receta, 'id'>) {
    const r = this.recetas.find(r => r.id === id);
    if (r) Object.assign(r, recetaActualizada);
  }

  eliminarReceta(id: number) {
    this.recetas = this.recetas.filter(r => r.id !== id);
  }

  toggleFavorita(id: number) {
    const r = this.recetas.find(r => r.id === id);
    if (r) r.favorita = !r.favorita;
  }

  getFavoritas(): Receta[] {
    return this.recetas.filter(r => r.favorita);
  }
}
