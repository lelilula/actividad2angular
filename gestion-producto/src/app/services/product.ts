import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { BehaviorSubject } from 'rxjs';
export interface ProductInterface {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  active: boolean;
}
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private url = 'https://api.npoint.io/1dee63ad8437c82b24fe';

 /* Un BehaviorSubject es un tipo especial de observable 
 que guarda un valor interno y emite ese valor cada vez que cambia*/
  private productosSubject = new BehaviorSubject<ProductInterface[]>([]);
  productos$ = this.productosSubject.asObservable();

  private productosOriginales: ProductInterface[] = [];

  constructor(private http: HttpClient) {
    this.cargarProductos();
  }

  cargarProductos() {
    this.http.get<ProductInterface[]>(this.url).subscribe({
      next: (productos: ProductInterface[]) => {
        this.productosOriginales = productos;
        this.productosSubject.next(productos);
      },
      error: (err) => console.error('Error al cargar productos:', err)
    });
  }

  eliminarProducto(id: string) {
    this.productosOriginales = this.productosOriginales.filter(p => p._id !== id);
    this.productosSubject.next(this.productosOriginales);
  }

  agregarProducto(datos: any) {

    const nuevoProducto: ProductInterface = {
      _id: crypto.randomUUID(),   // Generamos un ID único (trampilla)
      name: datos.name,
      description: datos.description,
      price: datos.price,
      category: datos.category,
      image: datos.image,
      active: datos.active
    };

    // Añadimos el nuevo producto al principio de la lista
    this.productosOriginales = [nuevoProducto, ...this.productosOriginales];

    // Emitimos la nueva lista para que Angular actualice la vista
    this.productosSubject.next(this.productosOriginales);
  }


  /*filtramos a partir de productosOriginales, no de la lista filtrada*/
  filtrarPorNombre(nombre: string) {
  const filtrados = this.productosOriginales.filter(p =>
    p.name.toLowerCase().includes(nombre.toLowerCase())
  );
  this.productosSubject.next(filtrados);
  }

  filtrarPorCategoria(categoria: string) {
  const filtrados = this.productosOriginales.filter(
    p =>
    p.category.toLowerCase().includes(categoria.toLowerCase())
  );
  this.productosSubject.next(filtrados);
  }

  filtrarPorActivo(soloActivos: boolean) {
  const filtrados = soloActivos
    ? this.productosOriginales.filter(p => p.active)
    : this.productosOriginales;

  this.productosSubject.next(filtrados);
  }
}