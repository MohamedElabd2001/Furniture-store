import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-card',
    templateUrl: './product-card.component.html',
    styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
    @Input() product!: Product;
    isFavorite = false;

    constructor(private router: Router) { }

    toggleFavorite(): void {
        this.isFavorite = !this.isFavorite;
    }

    addToCart(): void {
        // TODO: Implement cart functionality
        console.log('Added to cart:', this.product.name);
    }

    viewProduct(): void {
        this.router.navigate(['/product', this.product.id]);
    }
}
