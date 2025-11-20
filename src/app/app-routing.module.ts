import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaRecetasComponent } from './lista-recetas/lista-recetas';
import { FormRecetaComponent } from './form-receta/form-receta';
import { FavoritosComponent } from './favoritos/favoritos';
import { DetalleRecetaComponent } from './detalle-receta/detalle-receta';


const routes: Routes = [
  { path: '', redirectTo: '/lista', pathMatch: 'full' }, // redirige a la lista por defecto
  { path: 'lista', component: ListaRecetasComponent },
  { path: 'agregar', component: FormRecetaComponent },
  {path: 'agregar/:id', component:FormRecetaComponent},
  { path: 'favoritos', component: FavoritosComponent },
  {path: 'detalle/id', component: DetalleRecetaComponent},
  { path: '**', redirectTo: '/lista' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
