import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RecetaService } from '../receta.service';

@Component({
  selector: 'app-form-receta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-receta.html',
  styleUrls: ['./form-receta.css']
})
export class FormRecetaComponent {
  nombre = '';
  ingredientes = '';
  fecha = '';
  preparacion = '';
  mostrarAdvertencia = false;

  constructor(private recetaService: RecetaService, private router: Router) {}

  guardarReceta() {
    if (!this.nombre || !this.ingredientes || !this.fecha) {
      this.mostrarAdvertencia = true;
      return;
    }

    this.recetaService.agregarReceta({
      nombre: this.nombre,
      ingredientes: this.ingredientes,
      fecha: new Date(this.fecha),
      preparacion: this.preparacion,
      favorita: false
    });

    this.router.navigate(['/lista-recetas']);
  }
}
