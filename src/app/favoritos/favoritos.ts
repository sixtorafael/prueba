import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecetaService } from '../receta.service';
import { Receta } from '../receta.model';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favoritos.html'
})
export class FavoritosComponent {
  recetas: Receta[] = [];

  constructor(private recetaService: RecetaService) {
    this.recetas = this.recetaService.getFavoritas();
  }
}
