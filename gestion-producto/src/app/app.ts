import { Component, signal } from '@angular/core';
import {ProductService, ProductInterface} from './services/product';
import {ProductsList} from './components/products-list/products-list';
import { ProductFormComponent } from './components/product-form/product-form';
import { ProductFilter } from './components/product-filter/product-filter';
@Component({
  selector: 'app-root',
  imports: [ProductsList,ProductFormComponent,ProductFilter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  protected readonly title = signal('gestion-producto');

  productos: ProductInterface[] = [];

  constructor (private productService: ProductService){
  }

  onProductoCreado(producto: any) {
    this.productService.agregarProducto(producto);
  }
}
