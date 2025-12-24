import { Component } from '@angular/core';
import {ProductService, ProductInterface} from '../../services/product';

import { ProductsCard } from '../products-card/products-card';
@Component({
  selector: 'app-products-list',
  imports: [ProductsCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  /*array con estructura interface*/
  productos: ProductInterface[] = [];

  /*llama a cargarProducts para que se suscriba a la variable datos=productos*/
  constructor(private productService: ProductService) {
    this.productService.productos$.subscribe(productos => {
    this.productos = productos;
      console.log('Productos recibidos:', productos);
    });
  }
}