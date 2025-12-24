import { Component, Input } from '@angular/core';
import { ProductInterface, ProductService } from '../../services/product';

@Component({
  selector: 'app-products-card',
  imports: [],
  templateUrl: './products-card.html',
  styleUrl: './products-card.css',
})
export class ProductsCard {
  /*hijo adopta interface< usado en padre productlisthtml con etiqueta de selector*/
  @Input() productlist!: ProductInterface;

  constructor(private productService: ProductService) {}
  eliminar() {
    this.productService.eliminarProducto(this.productlist._id);
  }
}
