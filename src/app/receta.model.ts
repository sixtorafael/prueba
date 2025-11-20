export interface Receta {
  id: number;
  nombre: string;
  ingredientes: string;
  fecha: Date;
  preparacion?: string;
  favorita: boolean;
}
