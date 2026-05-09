import type { 
  Category 
} from '../types/types.index';

export interface Product {
  id: string
  nombre: string
  descripcion: string
  precio: number
  categoria: Category
  imagen?: string
}