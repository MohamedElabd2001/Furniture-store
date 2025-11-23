import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-list',
    templateUrl: './product-list.component.html',
    styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
    products: Product[] = [];
    filteredProducts: Product[] = [];
    selectedCategory = 'All';
    categories: string[] = ['All'];

    constructor(private productService: ProductService) { }

    ngOnInit(): void {
        this.products = this.productService.getProducts();
        this.filteredProducts = this.products;

        // Extract unique categories
        const uniqueCategories = [...new Set(this.products.map(p => p.category))];
        this.categories = ['All', ...uniqueCategories];
    }

    filterByCategory(category: string): void {
        this.selectedCategory = category;
        if (category === 'All') {
            this.filteredProducts = this.products;
        } else {
            this.filteredProducts = this.products.filter(p => p.category === category);
        }
    }
}
