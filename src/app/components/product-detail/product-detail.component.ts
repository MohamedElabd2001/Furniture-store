import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  selectedImageIndex = 0;
  quantity = 1;
  selectedColor = '';
  isFavorite = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.product = this.productService.getProductById(id);

      if (this.product && this.product.specifications?.colors?.length) {
        this.selectedColor = this.product.specifications.colors[0];
      }
    });
  }

  get selectedImage(): string {
    if (!this.product || !this.product.images || this.product.images.length === 0) {
      return this.product?.image || '';
    }
    return this.product.images[this.selectedImageIndex];
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  selectColor(color: string): void {
    this.selectedColor = color;
  }

  toggleFavorite(): void {
    this.isFavorite = !this.isFavorite;
  }

  addToCart(): void {
    console.log('Added to cart:', {
      product: this.product?.name,
      quantity: this.quantity,
      color: this.selectedColor
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  getRelatedProducts(): Product[] {
    if (!this.product) return [];

    return this.productService
      .getProductsByCategory(this.product.category)
      .filter(p => p.id !== this.product!.id)
      .slice(0, 4);
  }
}
