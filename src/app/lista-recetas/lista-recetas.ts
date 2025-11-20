import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { RecetaService } from '../receta.service';
import { Receta } from '../receta.model';

@Component({
  selector: 'app-lista-recetas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-recetas.html',
  styleUrls: ['./lista-recetas.css']
})
export class ListaRecetasComponent {
  recetas: Receta[] = [];

  constructor(private recetaService: RecetaService, private router: Router) {
    this.recetas = this.recetaService.getRecetas();
  }

  irAgregar() {
    this.router.navigate(['/form-receta']);
  }

  toggleFavorita(id: number) {
    this.recetaService.toggleFavorita(id);
    this.recetas = this.recetaService.getRecetas();
  }

  eliminar(id: number) {
    this.recetaService.eliminarReceta(id);
    this.recetas = this.recetaService.getRecetas();
  }

  verDetalle(id: number) {
    this.router.navigate(['/detalle-receta', id]);
  }

  editar(id: number) {
    this.router.navigate(['/agregar', id]);
  }
}
