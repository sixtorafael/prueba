import { Routes } from '@angular/router';
import { ListaRecetasComponent } from './lista-recetas/lista-recetas';
import { FormRecetaComponent } from './form-receta/form-receta';
import { DetalleRecetaComponent } from './detalle-receta/detalle-receta';

export const routes: Routes = [
    {path: '', redirectTo:'lista-recetas', pathMatch:'full'},
    {path:'lista-recetas', component:ListaRecetasComponent},
     {path:'form-receta', component:FormRecetaComponent},
      {path:'detalle-receta', component:DetalleRecetaComponent}
];
