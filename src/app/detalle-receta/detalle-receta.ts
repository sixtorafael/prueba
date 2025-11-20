import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RecetaService } from '../receta.service';
import { Receta } from '../receta.model';

@Component({
  selector: 'app-detalle-receta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle-receta.html',
  styleUrls: ['./detalle-receta.css']
})
export class DetalleRecetaComponent implements OnInit {
  receta: Receta | undefined;

  constructor(private route: ActivatedRoute, private recetaService: RecetaService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.receta = this.recetaService.getRecetas().find(r => r.id === id);
  }
}
